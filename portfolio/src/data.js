const REPO = 'https://github.com/qqqYara/analyst-projects/blob/main/'
const repoLink = (path) => REPO + encodeURI(path)

export const profile = {
  name: 'Yaroslav Mitiuk',
  subtitle: 'Data Analyst proficient in Excel/Google Sheets, SQL, Python, Tableau and Power\u00A0BI',
}

export const technologies = [
  {
    theme: 'Excel & Google Sheets Projects',
    projects: [
      {
        name: 'Bike Sales Dataset',
        description: 'Cleaning bike sales data and building pivot tables and an interactive dashboard.',
        icon: 'table',
        link: 'https://docs.google.com/spreadsheets/d/1IoaTl5f5BpEQoau5tWblkyVslKMsdRd4yOjNF-5IKJA/edit?usp=sharing',
      },
    ],
  },
  {
    theme: 'SQL Projects',
    projects: [
      {
        name: 'Data Cleaning Project',
        description: 'Cleaning a world layoffs dataset in MySQL: duplicates, standardization, nulls.',
        icon: 'clean',
        link: repoLink('MySQL Proj/Data Cleaning Project.sql'),
      },
      {
        name: 'Exploratory Data Analysis Project',
        description: 'Exploring layoff trends by company, industry, country and time.',
        icon: 'chart',
        link: repoLink('MySQL Proj/Exploratory Data Analysis Project.sql'),
      },
    ],
  },
  {
    theme: 'Python + Pandas Projects',
    projects: [
      {
        name: 'Data Cleaning with Pandas',
        description: 'Preparing a customer call list for outreach with Pandas.',
        icon: 'clean',
        link: repoLink('Python+Pandas Proj/Data Cleaning with Pandas.ipynb'),
      },
      {
        name: 'Exploratory Data Analysis with Pandas',
        description: 'Analyzing world population data: distributions, correlations, outliers.',
        icon: 'chart',
        link: repoLink('Python+Pandas Proj/EDA(Exploratory Data Analysis) with Pandas.ipynb'),
      },
      {
        name: 'Largest US Public Companies Web Scraping',
        description: 'Scraping a Wikipedia table into a Pandas DataFrame.',
        icon: 'globe',
        link: repoLink('Python+Pandas Proj/Largest public US companies Web Scraping + Pandas.ipynb'),
      },
    ],
  },
  {
    theme: 'Python Projects',
    projects: [
      {
        name: 'Amazon Web Scraper',
        description: 'Tracking an Amazon product price over time with BeautifulSoup and email alerts.',
        icon: 'globe',
        link: repoLink('Python/Amazon Web Scraper Project.ipynb'),
      },
      {
        name: 'Automate API Extraction',
        description: 'Pulling live cryptocurrency listings from the CoinMarketCap API into Pandas.',
        icon: 'api',
        link: repoLink('Python/Automate API Extraction.ipynb'),
      },
      {
        name: 'Automated File Sorter',
        description: 'Organizing files into folders by type with a Python script.',
        icon: 'folder',
        link: repoLink('Python/Automated File Sorter in File Explorer.ipynb'),
      },
      {
        name: 'BMI Calculator',
        description: 'Simple interactive BMI calculator in Python.',
        icon: 'calc',
        link: repoLink('Python/BMI Calculator.ipynb'),
      },
    ],
  },
  {
    theme: 'Tableau Projects',
    projects: [
      {
        name: 'AirBnB Price Analysis',
        description: 'Interactive Tableau dashboard exploring AirBnB listing prices.',
        icon: 'chart',
        link: 'https://public.tableau.com/app/profile/yaroslav.mitiuk/viz/AirBnBProject_17935258860350/Dashboard1',
      },
    ],
  },
  {
    theme: 'Power BI Projects',
    projects: [
      {
        name: 'Data Professional Survey Dashboard',
        description: 'Interactive dashboard on salaries, roles and satisfaction of data professionals.',
        icon: 'dashboard',
        link: repoLink('PowerBI Proj/Data Professional Survey - Full Project.pbix'),
      },
    ],
  },
]

// Replace placeholders with your real contact details.
export const contacts = {
  phone: '+380 93 996 10 86',
  email: 'mitiukyv@gmail.com',
  socials: [
    { name: 'GitHub', icon: 'github', link: 'https://github.com/qqqYara' },
    { name: 'LinkedIn', icon: 'linkedin', link: 'https://www.linkedin.com/in/yaroslav-mitiuk-5a674a177/' },
    { name: 'Telegram', icon: 'telegram', link: 'https://t.me/your_username' },
    { name: 'Discord', icon: 'discord', link: 'https://discord.com/users/169198503136854016' },
  ],
}
