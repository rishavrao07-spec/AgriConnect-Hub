import React, { useState, useEffect } from 'react';
import { BookOpen, Search, ChevronDown } from 'lucide-react';

const guides = [
  {
    id: 'crop-calendar', title: 'Seasonal crop calendar', category: 'Crop planning',
    summary: 'Plan sowing and harvesting around the main Indian growing seasons.',
    seasons: [
      ['Kharif (monsoon)', 'Jun–Jul', 'Oct–Nov', 'Rice, maize, bajra, soybean'],
      ['Rabi (winter)', 'Oct–Dec', 'Mar–Apr', 'Wheat, mustard, chickpea, peas'],
      ['Zaid (summer)', 'Mar–Apr', 'May–Jun', 'Cucumber, watermelon, summer moong']
    ],
    points: [
      ['Before sowing', 'Select a suitable local variety, arrange quality seed, check soil conditions and prepare the field.'],
      ['During growth', 'Track rainfall, soil moisture, weeds and crop health; plan irrigation and nutrition for the crop stage.'],
      ['At harvest', 'Check crop maturity, plan labour and storage, and record yield and sale prices.']
    ],
    note: 'Months are approximate examples for India, especially northern India. Local weather, crop variety and irrigation can change the dates. Confirm with your local agricultural extension office.',
    source: ['Indian Economic Service – Cropping seasons', 'https://www.ies.gov.in/arthapedia/concept/cropping-seasons-india-kharif-rabi']
  },
  {
    id: 'soil-health', title: 'Soil health basics', category: 'Soil management',
    summary: 'Maintain fertile, well-structured soil that supports roots, nutrients and water retention.',
    points: [
      ['Test the soil', 'Use a soil-testing laboratory to assess pH, organic carbon and available nutrients before planning fertilizer applications.'],
      ['Build organic matter', 'Use well-decomposed compost and appropriate crop residues; consider cover crops and green manures where suitable.'],
      ['Rotate crops', 'Alternate crops, including suitable legumes, to diversify root systems and break some pest and disease cycles.'],
      ['Protect soil structure', 'Reduce unnecessary tillage, avoid working very wet soil and keep soil covered where possible to limit erosion.'],
      ['Manage nutrients', 'Follow soil-test and crop-specific recommendations instead of applying the same fertilizer rate to every field.']
    ],
    note: 'Soil amendments and fertilizer amounts depend on the soil report, crop and local recommendations.'
  },
  {
    id: 'irrigation', title: 'Water-saving irrigation', category: 'Water management',
    summary: 'Use water efficiently by matching irrigation to crop demand, soil moisture and weather.',
    points: [
      ['Drip irrigation', 'Deliver water near plant roots through emitters. Check filters and emitters regularly for blockages.'],
      ['Sprinkler irrigation', 'Distribute water across suitable crops and fields. Avoid strong winds and check for uneven coverage.'],
      ['Mulching', 'Cover suitable soil with crop residues or other appropriate mulch to reduce evaporation and suppress weeds.'],
      ['Schedule irrigation', 'Check soil moisture and rainfall forecasts. Adjust watering according to growth stage and soil type rather than using a fixed daily schedule.'],
      ['Conserve and maintain', 'Repair leaks, prevent runoff and consider rainwater harvesting where feasible and permitted.']
    ],
    note: 'Choose irrigation equipment and schedules for your crop, water availability, soil and local climate.'
  },
  {
    id: 'pest-management', title: 'Integrated pest management', category: 'Crop protection',
    summary: 'Prevent and manage crop pests using a combination of monitoring, cultural, biological and other suitable controls.',
    points: [
      ['Inspect regularly', 'Look for symptoms, damaged leaves and insects. Identify the pest or disease correctly before deciding on treatment.'],
      ['Prevent outbreaks', 'Use suitable resistant varieties, crop rotation, healthy seed and good field sanitation.'],
      ['Protect beneficial organisms', 'Conserve natural predators and use crop-appropriate biological controls or monitoring traps where recommended.'],
      ['Decide when to act', 'Consider pest levels, crop stage, natural enemies and locally recommended action thresholds.'],
      ['Use pesticides responsibly', 'If needed, choose only products registered for the crop and pest, follow label directions and protective equipment requirements, and observe the pre-harvest interval.']
    ],
    note: 'Seek local expert advice if identification is uncertain. This guide does not prescribe pesticide products or application rates.',
    source: ['FAO – Integrated pest management', 'https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/scpi-home/managing-ecosystems/integrated-pest-management/ipm-how/en/']
  },
  {
    id: 'farm-records', title: 'Farm record keeping', category: 'Farm business',
    summary: 'Track farm activities, costs, harvests and sales to improve planning and understand profitability.',
    points: [
      ['Field and crop records', 'Record field name, area, crop, variety, sowing date and expected harvest date.'],
      ['Input and activity records', 'Log seeds, fertilizer, irrigation, labour, equipment and crop protection activities, including date, quantity and cost.'],
      ['Harvest and sales', 'Record harvested quantity, losses, sold quantity, selling price and buyer information.'],
      ['Review finances', 'Total your sales and expenses. Compare results across fields and seasons, including overhead costs when estimating profit.'],
      ['Maintain a routine', 'Update records after each activity and keep backups of notebooks or digital records.']
    ],
    example: true,
    note: 'The example below illustrates a simple record; actual quantities and costs will vary.'
  },
  {
    id:'equipment-planning', title:'Farm equipment planning', category:'Mechanisation',
    summary:'Choose suitable tools according to crop, field conditions and budget.',
    points:[['Identify the task','List operations such as land preparation, sowing, weeding, irrigation and harvest.'],['Compare options','Check capacity, compatibility, service availability, rental costs and expected usage.'],['Maintain equipment','Follow the manufacturer’s maintenance and safety instructions; use trained operators.']],
    note:'Equipment choice depends on farm size, crop and local conditions. This guide does not provide equipment bookings or rental prices.'
  },
  {
    id:'marketing', title:'Farm marketing basics', category:'Farm business',
    summary:'Prepare produce for sale and compare marketing options.',
    points:[['Prepare produce','Sort and grade where appropriate, use suitable packaging and plan storage and transport.'],['Compare markets','Ask about local market prices, quality requirements, fees and delivery arrangements.'],['Keep records','Document quantity, sale price, buyer details, payment terms and transport costs.']],
    note:'No live prices, buyers or transactions are available on this demonstration site.'
  }
];

function GuideDetails({ guide }) {
  return <>
    <p className="guide-summary">{guide.summary}</p>
    {guide.seasons && <div className="guide-table-wrap" tabIndex={0} role="region" aria-label="Example crop calendar"><table className="guide-table"><caption>Typical crop calendar</caption><thead><tr>{['Season','Sowing','Harvest','Example crops'].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{guide.seasons.map(row => <tr key={row[0]}>{row.map((cell,i) => i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}
    <h4>Practical steps</h4>
    <ul className="guide-points">{guide.points.map(([heading,detail]) => <li key={heading}><strong>{heading}:</strong> {detail}</li>)}</ul>
    <p className="guide-note">{guide.note}</p>
    {guide.example && <div className="guide-table-wrap" tabIndex={0} role="region" aria-label="Example farm record"><table className="guide-table"><caption>Sample expense log</caption><thead><tr><th scope="col">Date</th><th scope="col">Activity</th><th scope="col">Cost (₹)</th></tr></thead><tbody><tr><td>10 Nov</td><td>Seeds</td><td>1,500</td></tr><tr><td>12 Nov</td><td>Field preparation</td><td>2,000</td></tr><tr><th scope="row" colSpan={2}>Total</th><td>3,500</td></tr></tbody></table></div>}
    {guide.source && <a className="guide-source" href={guide.source[1]} target="_blank" rel="noopener noreferrer">Further reading: {guide.source[0]} ↗</a>}
  </>;
}

export default function Resources() {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(null);
  useEffect(() => {
    const openLinkedGuide = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#guide-')) return;
      const guide = guides.find(g => '#guide-' + encodeURIComponent(g.title) === hash);
      if (guide) { setQuery(''); setExpanded(guide.id); }
    };
    openLinkedGuide();
    window.addEventListener('hashchange', openLinkedGuide);
    return () => window.removeEventListener('hashchange', openLinkedGuide);
  }, []);
  const term = query.trim().toLowerCase();
  const filtered = guides.filter(g => JSON.stringify(g).toLowerCase().includes(term));
  return <section className="resources section" id="resources" aria-labelledby="resource-heading">
    <div className="resource-intro">
      <span className="section-kicker">LEARN &amp; GROW</span>
      <h2 id="resource-heading">Knowledge is your<br/><span>best farm tool.</span></h2>
      <p>Browse simple, actionable guides designed to help you make confident decisions throughout the season.</p>
      <div className="searchbox"><Search size={18} aria-hidden="true"/><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search farming guides..." aria-label="Search farming guides"/></div>
      <p className="guide-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'guide' : 'guides'} available · Select a guide to read more.</p>
    </div>
    <div className="resource-list">
      {filtered.map(guide => {
        const isOpen = expanded === guide.id;
        return <article className={'guide-item' + (isOpen ? ' guide-open' : '')} key={guide.id}>
          <h3 className="guide-heading"><button className="guide-toggle" type="button" id={'toggle-' + guide.id} aria-expanded={isOpen} aria-controls={'panel-' + guide.id} onClick={() => setExpanded(isOpen ? null : guide.id)}>
            <span className="resource-num">{String(guides.indexOf(guide) + 1).padStart(2,'0')}</span><BookOpen size={20} aria-hidden="true"/><span className="guide-title">{guide.title}<small>{guide.category}</small></span><ChevronDown className="guide-chevron" size={18} aria-hidden="true"/>
          </button></h3>
          <div className="guide-panel" id={'panel-' + guide.id} role="region" aria-labelledby={'toggle-' + guide.id} hidden={!isOpen}><GuideDetails guide={guide}/></div>
        </article>;
      })}
      {filtered.length === 0 && <div className="guide-empty"><p>No guides match your search.</p><button type="button" className="text-link" onClick={() => setQuery('')}>Clear search</button></div>}
    </div>
  </section>;
}
