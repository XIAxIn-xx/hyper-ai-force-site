import type { ProductSlug } from "@/data/products";

// Product highlights: panoramic coverage, patrol duration, full-load grade.
export function SpecDiagram({slug}:{slug:ProductSlug}) {
  return <svg className="spec-diagram" viewBox="0 0 108 58" fill="none" aria-hidden="true">
    {slug === "force-01" ? <>
      <g transform="translate(53 29)">
        <circle r="27" strokeDasharray="1 3.24" />
        <circle r="21" /><circle r="12" />
        <path d="M-34 0H34M0-26V26" strokeDasharray="3 2" />
        <g className="spec-sweep">
          <path d="M0 0V-21A21 21 0 0 1 21 0Z" fill="currentColor" fillOpacity=".16" stroke="none"/>
          <path d="M0 0V-24" stroke="currentColor" strokeWidth="2"/>
        </g>
        <circle r="3" fill="currentColor" stroke="none"/>
      </g>
      <text x="80" y="16">360°</text>
    </> : slug === "force-05" ? <>
      <path d="M6 39H102M6 17H102" />
      {[0,1,2,3].map(i=><g key={i} transform={`translate(${7+24*i} 0)`}>
        <path d="M0 10V39M6 13V17M12 13V17M18 13V17"/>
        <rect className="spec-cell" style={{animationDelay:i*.2+"s"}} y="21" width="21" height="14" fill="currentColor" stroke="none"/>
        <text y="52">{i}</text>
      </g>)}
      <path d="M102 10V39"/><text x="90" y="52">4h</text>
    </> : <>
      <path d="M4 51H104M9 51H84V6Z" strokeDasharray="3 2"/>
      <path d="M9 51L84 6" stroke="currentColor" strokeWidth="2"/>
      <path d="M40 32.4A36 36 0 0 1 45 51" />
      <text x="49" y="46">31°</text>
      <path d="M93 6V51M90 6H96M90 51H96"/>
      <g className="spec-climb"><circle cx="9" cy="51" r="3.3" fill="currentColor" stroke="none"/></g>
    </>}
  </svg>;
}
