const XS = [100, 225, 355, 485];

export default function Perimeter({ active = -1, animated = false }) {
  const story = active >= 0;
  const on = (i) => (active === i ? ' on' : '');
  return (
    <svg
      className={'perimeter-svg' + (story ? ' has-active' : '')}
      viewBox='0 0 600 380'
      role='img'
      aria-labelledby='pd-title pd-desc'
    >
      <title id='pd-title'>Request path on a sovereign AI platform</title>
      <desc id='pd-desc'>
        A user request crosses the region boundary through Identity-Aware Proxy, passes the LLM gateway on GKE and the
        MCP server audit point, and reaches model serving. Cost guardrails apply at the gateway, and every call is
        written to the audit log.
      </desc>
      <defs>
        <linearGradient id='pd-grad' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#2997ff' />
          <stop offset='1' stopColor='#bf5af2' />
        </linearGradient>
        <filter id='pd-glow' x='-200%' y='-200%' width='500%' height='500%'>
          <feGaussianBlur stdDeviation='5' result='blur' />
          <feMerge>
            <feMergeNode in='blur' />
            <feMergeNode in='SourceGraphic' />
          </feMerge>
        </filter>
        <marker id='pd-arrow' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'>
          <path d='M0 0 L10 5 L0 10 z' className='pd-arrowhead' />
        </marker>
      </defs>

      <g className={'pd-g' + on(3)}>
        <rect x='100' y='20' width='480' height='340' rx='24' className='pd-region' />
        <text x='124' y='48' className='pd-zone'>
          Region boundary
        </text>
      </g>

      <g className='pd-base'>
        <rect x='150' y='64' width='410' height='262' rx='18' className='pd-service' />
        <text x='170' y='90' className='pd-zone'>
          Service perimeter
        </text>
        <line x1='38' y1='200' x2='76' y2='200' className='pd-flow' markerEnd='url(#pd-arrow)' />
        <line x1='122' y1='200' x2='175' y2='200' className='pd-flow' markerEnd='url(#pd-arrow)' />
        <line x1='273' y1='200' x2='305' y2='200' className='pd-flow' markerEnd='url(#pd-arrow)' />
        <line x1='403' y1='200' x2='435' y2='200' className='pd-flow' markerEnd='url(#pd-arrow)' />
      </g>

      <g className={'pd-g' + on(0)}>
        <circle cx='30' cy='200' r='7' className='pd-user' />
        <text x='30' y='228' textAnchor='middle' className='pd-sub'>
          User
        </text>
        <rect x='78' y='187' width='44' height='26' rx='13' className='pd-gate' />
        <text x='100' y='204.5' textAnchor='middle' className='pd-gate-text'>
          IAP
        </text>
      </g>

      <g className={'pd-g' + on(1)}>
        <line x1='225' y1='144' x2='225' y2='176' className='pd-side' />
        <rect x='170' y='108' width='110' height='36' rx='10' className='pd-node pd-node-side' />
        <text x='225' y='130.5' textAnchor='middle' className='pd-label pd-small'>
          Cost guardrails
        </text>
        <rect x='177' y='178' width='96' height='44' rx='10' className='pd-node' />
        <text x='225' y='197' textAnchor='middle' className='pd-label'>
          LLM gateway
        </text>
        <text x='225' y='212' textAnchor='middle' className='pd-sub'>
          on GKE
        </text>
      </g>

      <g className={'pd-g' + on(2)}>
        <line x1='355' y1='222' x2='355' y2='270' className='pd-side' markerEnd='url(#pd-arrow)' />
        <rect x='307' y='178' width='96' height='44' rx='10' className='pd-node pd-node-key' />
        <text x='355' y='197' textAnchor='middle' className='pd-label'>
          MCP server
        </text>
        <text x='355' y='212' textAnchor='middle' className='pd-sub'>
          audit point
        </text>
        <rect x='307' y='272' width='96' height='36' rx='10' className='pd-node pd-node-side' />
        <text x='355' y='294.5' textAnchor='middle' className='pd-label pd-small'>
          Audit log
        </text>
      </g>

      <g className={'pd-g' + on(3)}>
        <rect x='437' y='178' width='96' height='44' rx='10' className='pd-node' />
        <text x='485' y='197' textAnchor='middle' className='pd-label'>
          Model serving
        </text>
        <text x='485' y='212' textAnchor='middle' className='pd-sub'>
          Vertex AI, Gemma
        </text>
      </g>

      {animated && (
        <>
          <circle r='6' cx='0' cy='0' className='pd-packet' filter='url(#pd-glow)'>
            <animateMotion
              dur='3.4s'
              begin='0.8s'
              fill='freeze'
              path='M30 200 H485'
              calcMode='spline'
              keyTimes='0;1'
              keySplines='0.45 0 0.25 1'
            />
          </circle>
          <circle r='6' cx='485' cy='200' className='pd-packet-static' filter='url(#pd-glow)' />
        </>
      )}

      {story && (
        <circle
          r='7'
          cx='0'
          cy='200'
          className='pd-packet-move'
          filter='url(#pd-glow)'
          style={{ transform: 'translate(' + XS[active] + 'px, 0px)' }}
        />
      )}
    </svg>
  );
}
