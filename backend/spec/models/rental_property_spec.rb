require "rails_helper"

RSpec.describe RentalProperty, type: :model do
  describe ".generate_identifier" do
    it "slugifies a simple address" do
      result = described_class.generate_identifier("742 Evergreen Terrace, Springfield, IL 62704")
      expect(result).to(eq("742_evergreen_terrace_springfield_il_62704"))
    end

    it "includes apartment/unit in the slug" do
      result = described_class.generate_identifier("100 Broadway, Apt 3B, New York, NY 10005")
      expect(result).to(eq("100_broadway_apt_3b_new_york_ny_10005"))
    end

    it "strips special characters" do
      result = described_class.generate_identifier("123 O'Brien St., Suite #4, Dallas, TX 75201")
      expect(result).to(eq("123_obrien_st_suite_4_dallas_tx_75201"))
    end
  end
end
