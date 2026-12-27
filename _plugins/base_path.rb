# frozen_string_literal: true

# Hand written links start at the root. When the site is served from a folder, put the folder in front.
Jekyll::Hooks.register %i[pages documents], :post_render, priority: :low do |doc|
  base = doc.site.config["baseurl"].to_s
  next if base.empty? || doc.output_ext != ".html"

  doc.output = doc.output.gsub(%r{(\s(?:href|src|action)=["'])/(?!/)(?!#{Regexp.escape(base.delete_prefix('/'))}(?:/|["']))}) { "#{$1}#{base}/" }
end
