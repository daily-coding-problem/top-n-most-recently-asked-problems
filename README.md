<h1>
  <img src="brand/logo.svg" width="44" height="44" align="absmiddle" alt=""> Top N Most Recently Asked Problems
</h1>

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.gif" width="800" alt="create_leetcode_url.js writes a LeetCode company page address for the company, difficulty and time range you choose.">
  </picture>
</p>

<p>
  <a href="create_leetcode_url.js"><img src="https://img.shields.io/badge/JavaScript-code-DDD7F4?style=flat-square&labelColor=211B42&logo=javascript&logoColor=DDD7F4" alt="Written in JavaScript"></a>
  <a href="create_leetcode_url.js"><img src="https://img.shields.io/badge/LeetCode-company%20pages-DDD7F4?style=flat-square&labelColor=211B42&logo=leetcode&logoColor=DDD7F4" alt="Builds LeetCode company page addresses"></a>
  <a href="test"><img src="https://img.shields.io/badge/Node.js-tests-DDD7F4?style=flat-square&labelColor=211B42&logo=nodedotjs&logoColor=DDD7F4" alt="Tested with Node.js"></a>
  <a href=".flox/env/manifest.toml"><img src="https://img.shields.io/badge/Flox-dev%20env-DDD7F4?style=flat-square&labelColor=211B42" alt="Developed and checked with Flox"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/PolyForm%20Shield%201.0.0-license-DDD7F4?style=flat-square&labelColor=211B42" alt="PolyForm Shield 1.0.0 license"></a>
</p>

![Example](/images/example.png)

Top N Most Recently Asked Problems is a JavaScript-based tool designed to generate URLs for accessing LeetCode problems specifically categorized by company, difficulty, and timeframe. This tool allows users to focus their study on the most frequently asked questions in technical interviews.

## Table of Contents

-  [Features](#features)
-  [Prerequisites](#prerequisites)
-  [Usage](#usage)
-  [License](#license)

## Features

-  Generates LeetCode URLs for specific companies based on difficulty and timeframe.
-  Fetches the most recently asked problems for targeted interview preparation.
-  Outputs problem details in a structured format.

## Prerequisites

Before you begin, ensure you have met the following requirements:

-  A modern web browser (e.g., Chrome, Firefox) to run the JavaScript code.
-  LeetCode Premium access to view company-specific problems.

## Usage

### Create a URL for a Specific Company

To generate a URL for a specific company (e.g., Amazon, Meta, Google), follow these steps:

1. **Open LeetCode**:
   - Visit the LeetCode homepage at [https://leetcode.com/](https://leetcode.com/).

2. **Open Developer Tools**:
   - Right-click anywhere on the page and select **Inspect**, or press `F12` on your keyboard.

3. **Go to the Console Tab**:
   - In the Developer Tools, click on the **Console** tab.

4. **Run the Script**:
   - Copy and paste the code from [`create_leetcode_url.js`](/create_leetcode_url.js) into the console and press `Enter`. You will need to modify the script to select your *company*, *timeframe*, and *difficulties*.

5. **Generate the URL**:
   - The script will output a URL that you can use to access the LeetCode problems for the specified company.

### Obtain Top N Most Recently Asked Questions

Once you have the URL, you can obtain the top N most recently asked questions by following these steps:

1. **Open LeetCode Company Page**:
   - Navigate to the specific company page on LeetCode (e.g., [https://leetcode.com/company/microsoft/](https://leetcode.com/company/microsoft/)).

2. **Open Developer Tools**:
   - Right-click on the page and select **Inspect**, or press `F12` on your keyboard.

3. **Go to the Console Tab**:
   - Click on the **Console** tab in the Developer Tools.

4. **Run the Script**:
   - Copy and paste the code from [`get_top_n_most_recently_asked_problems.js`](/get_top_n_most_recently_asked_problems.js) into the console and press `Enter`.

5. **View the Results**:
   - The script will extract and display the top N most recently asked questions in a structured format in the console.

## Test

The repository has no hosted CI. Its checks run locally with Bellows, the merge check, which needs Flox and Bellows installed. Without them, from the repository root, run the same checks with Node 22:

```sh
node --check create_leetcode_url.js
node --check get_top_n_most_recently_asked_problems.js
node --test
```

With Bellows and Flox installed, the same checks run from the repository root with `bellows verify --repository daily-coding-problem/top-n-most-recently-asked-problems --base origin/main --profile local`. It tests only committed changes. The LeetCode company list itself needs LeetCode Premium, so no check reads it.

## License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/) -- see [LICENSE](LICENSE) for details.
