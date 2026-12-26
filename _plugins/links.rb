# frozen_string_literal: true

# Links to other sites open in a new tab.
Jekyll::Hooks.register %i[pages documents], :post_render do |doc|
  next unless doc.output_ext == ".html"

  own = doc.site.config["url"].to_s
  doc.output = doc.output.gsub(%r{<a\b[^>]*\bhref="https?://[^"]*"[^>]*>}) do |tag|
    next tag if tag.include?("target=") || (!own.empty? && tag.include?(%(href="#{own})))

    tag.sub(/>\z/, ' target="_blank" rel="noopener">')
  end
end
