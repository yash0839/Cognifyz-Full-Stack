
const getCountry = async (req, res) => {
  try {
    const countryName = req.params.name?.trim();

    if (!countryName) {
      return res.status(400).json({
        success: false,
        message: "Country name is required"
      });
    }

    const url = `https://api.restcountries.com/countries/v5/names.common/${encodeURIComponent(countryName)}`;

    const response = await fetch(url, {
      headers: {
       Authorization: `Bearer ${process.env.REST_COUNTRIES_API_KEY}`
      },
      signal: AbortSignal.timeout(10000)
    });

    let result;

    try {
      result = await response.json();
    } catch {
      return res.status(502).json({
        success: false,
        message: "Invalid response from external API"
      });
    }

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message:
          result?.errors?.[0]?.message ||
          "External API request failed"
      });
    }

    const country = result?.data?.objects?.[0];

    if (!country) {
      return res.status(404).json({
        success: false,
        message: "Country not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        name: country.names?.common || "Not available",
        officialName: country.names?.official || "Not available",
        capital: country.capitals?.[0]?.name || "Not available",
        region: country.region || "Not available",
        population: country.population ?? "Not available",
        flag: country.flag?.emoji || "Not available"
      }
    });

  } catch (error) {
    console.error("Country API Error:", error.message);

    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      return res.status(504).json({
        success: false,
        message: "External API request timed out"
      });
    }

    return res.status(502).json({
      success: false,
      message: "Unable to connect to external API"
    });
  }
};

module.exports = { getCountry };
