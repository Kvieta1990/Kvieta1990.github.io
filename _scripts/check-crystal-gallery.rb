# Run from the checkout with ruby _scripts/check-crystal-gallery.rb
require "yaml"
require "uri"

Dir.chdir(File.expand_path("..", __dir__))
assets = "assets/crystal-gallery"
files = Dir["_data/crystal_gallery/*.yml"]
abort "No gallery entries found" if files.empty?
total = 0

files.each do |file|
  id = File.basename(file, ".yml")
  abort "#{file} needs a lowercase, hyphenated filename" unless id.match?(/\A[a-z0-9-]+\z/)
  family = YAML.safe_load_file(file)
  %w[name group description].each do |field|
    abort "#{file} needs #{field}" unless family[field].is_a?(String) && !family[field].strip.empty?
  end
  if family.key?("characteristics")
    details = family["characteristics"]
    unless details.is_a?(Hash) && details.all? { |key, text| [key, text].all? { |s| s.is_a?(String) && !s.strip.empty? } }
      abort "#{file} characteristics must map labels to nonempty text"
    end
  end
  if family.key?("introduction")
    ref = family["introduction"]
    unless ref.is_a?(Hash) && %w[title source url].all? { |k| ref[k].is_a?(String) && !ref[k].strip.empty? }
      abort "#{file} introduction needs a title, source and url"
    end
    begin
      url = URI.parse(ref["url"])
      abort "#{file} introduction needs an HTTP or HTTPS link" unless url.is_a?(URI::HTTP) && url.host
    rescue URI::InvalidURIError
      abort "#{file} introduction has an invalid URL"
    end
  end
  materials = family["materials"]
  abort "#{file} needs a materials list" unless materials.is_a?(Array) && !materials.empty?
  # Compare names literally to catch capitalization errors on Windows before deployment.
  abort "#{file} needs #{assets}/#{id}/" unless Dir.children(assets).include?(id)
  folder = "#{assets}/#{id}"
  names = Dir.children(folder)
  listed = []
  materials.each_with_index do |item, i|
    context = "#{file}, material #{i + 1}"
    abort "#{context} needs a quoted formula" unless item["formula"].is_a?(String) && !item["formula"].strip.empty?
    cif = item["cif"]
    unless names.include?(cif) && cif.downcase.end_with?(".cif") && File.file?("#{folder}/#{cif}") && File.size?("#{folder}/#{cif}")
      abort "#{context} needs a nonempty CIF at #{folder}/#{cif}"
    end
    abort "#{context} repeats #{cif}" if listed.include?(cif)
    listed << cif
    lengths = item["lengths"]
    if lengths && !(lengths.is_a?(Array) && lengths.size == 3 && lengths.all? { |n| n.is_a?(Numeric) && n.positive? })
      abort "#{context} needs three positive cell lengths or no lengths field"
    end
    if item.key?("gap") && !item["gap"].is_a?(Numeric)
      abort "#{context} needs a numeric gap or no gap field"
    end
    if item["url"] && !item["url"].to_s.match?(%r{\Ahttps?://\S+\z})
      abort "#{context} needs an HTTP or HTTPS source link"
    end
  end
  if family["representative"] && !listed.include?(family["representative"])
    abort "#{file} representative must be a CIF in materials"
  end
  total += listed.size
end
puts "Checked #{files.size} structure types and #{total} CIF files."
