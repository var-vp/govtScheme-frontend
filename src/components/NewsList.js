import React from "react";

const sampleNews = [
  { title: "New Startup Grants Announced", date: "2025-10-01", link: "https://startupindia.gov.in" },
  { title: "PM Scholarship Scheme - Application Open", date: "2025-09-15", link: "https://scholarships.gov.in" },
  { title: "PM Kisan - Latest Beneficiary List", date: "2025-08-20", link: "https://pmkisan.gov.in" }
];

function NewsList() {
  return (
    <aside style={{ marginTop: 18 }}>
      <h3>Latest Updates</h3>
      <ul className="news-list">
        {sampleNews.map((n, i) => (
          <li key={i}>
            <a href={n.link} target="_blank" rel="noreferrer">{n.title}</a>
            <div className="news-date">{n.date}</div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default NewsList;
