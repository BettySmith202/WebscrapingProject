import pandas as pd
import requests

url = "https://en.wikipedia.org/wiki/International_Dark_Sky_Park"

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                  "AppleWebKit/537.36 (KHTML, like Gecko) "
                  "Chrome/125.0.0.0 Safari/537.36"
}

response = requests.get(url, headers=headers)
response.raise_for_status()

# Extract all tables
tables = pd.read_html(response.text)

print(f"Found {len(tables)} tables on the page")

# Check what they are
for i, table in enumerate(tables):
    print(f"\nTable {i} preview:")
    print(table.head())

# Save all tables for inspection
for i, table in enumerate(tables):
    table.to_csv(f"darksky_table_{i}.csv", index=False)

print("\nAll tables saved as CSV files!")
