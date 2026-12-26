# frozen_string_literal: true

require "digest"

# Adds a hash of the file to the address of every script, stylesheet, image and map file, so browsers
# fetch a new copy when it changes. Fonts are left out: site.css links to them by plain address.
Jekyll::Hooks.register :site, :pre_render do |site|
  site.config["asset_hashes"] = Hash.new do |seen, path|
    file = File.join(site.source, path)
    seen[path] = File.file?(file) ? Digest::MD5.file(file).hexdigest[0, 8] : nil
  end
end

Jekyll::Hooks.register %i[pages documents], :post_render do |doc|
  next unless doc.output_ext == ".html"

  base = doc.site.config["baseurl"].to_s
  hashes = doc.site.config["asset_hashes"]
  doc.output = doc.output.gsub(%r{\b(src|href|data-src)="#{Regexp.escape(base)}(/assets/[^"?#]+\.(?:css|js|json|webp|png|jpg|svg))"}) do |found|
    hash = hashes[$2]
    hash ? %(#{$1}="#{base}#{$2}?v=#{hash}") : found
  end
  # The search index is built from every page, so it gets a new address on every build.
  doc.output = doc.output.sub(%(data-index="#{base}/search.json"), %(data-index="#{base}/search.json?v=#{doc.site.time.to_i}"))
end
