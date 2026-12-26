# frozen_string_literal: true

# Small pages at old addresses that send visitors and search engines to the new one. List: _data/redirects.yml
class Redirects < Jekyll::Generator
  priority :high

  def generate(site)
    (site.data["redirects"] || {}).each do |from, to|
      page = Jekyll::PageWithoutAFile.new(site, site.source, from.delete_prefix("/").chomp("/"), "index.html")
      page.data.merge!("title" => "Moved", "sitemap" => false, "layout" => "redirect", "to" => to)
      site.pages << page
    end
  end
end
