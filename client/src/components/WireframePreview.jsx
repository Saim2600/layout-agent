import { useMemo } from 'react';

const TYPE_COLORS = {
  image: { bg: 'rgba(59,130,246,0.2)', border: 'rgba(59,130,246,0.5)' },
  text:  { bg: 'rgba(251,191,36,0.2)', border: 'rgba(251,191,36,0.5)' },
  shape: { bg: 'rgba(244,207,27,0.3)', border: 'rgba(244,207,27,0.6)' },
};

function getNodeStyle(node, scale) {
  const colors = TYPE_COLORS[node.type] || TYPE_COLORS.image;
  const isCircle = node.data?.shapeType === 'circle';
  const fillColor = node.style?.visual?.fill?.value;

  return {
    position: 'absolute',
    left: `${node.nx * 100}%`,
    top: `${node.ny * 100}%`,
    width: `${node.nw * 100}%`,
    height: `${node.nh * 100}%`,
    background: (fillColor && fillColor !== 'none')
      ? fillColor + '55'
      : colors.bg,
    border: `1px dashed ${colors.border}`,
    borderRadius: isCircle ? '50%' : '2px',
    overflow: 'hidden',
    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: '2px 3px',
  };
}

export default function WireframePreview({ layout }) {
  const { artboard, children, scale } = useMemo(() => {
    const rootId = layout.rootNodes[0];
    const artboard = layout.nodes[rootId];
    const children = (artboard?.children || [])
      .map((id) => layout.nodes[id])
      .filter(Boolean);
    return { artboard, children, scale: 1 };
  }, [layout]);

  if (!artboard) return null;

  const W = artboard.width;
  const H = artboard.height;
  const aspectRatio = H / W;
  const bgColor = artboard.data?.backgroundColor || '#ffffff';

  return (
    <div className="w-full h-full flex items-center justify-center p-4 overflow-hidden">
      <div
        className="relative shadow-2xl"
        style={{
          width: '100%',
          maxWidth: '100%',
          aspectRatio: `${W} / ${H}`,
          maxHeight: '100%',
          background: bgColor,
          border: '1px solid rgba(255,255,255,0.15)',
          overflow: 'hidden',
        }}
      >
        {children.map((node) => {
          const scaledFs = node.style?.visual?.fontSize
            ? Math.max(7, node.style.visual.fontSize * (1 / W) * 100)
            : 10;

          return (
            <div key={node.id} style={getNodeStyle(node)}>
              {node.type === 'text' ? (
                <span
                  style={{
                    fontSize: `${scaledFs * 0.55}cqw`,
                    fontWeight: node.style?.visual?.fontWeight || 400,
                    fontStyle: node.style?.visual?.fontStyle || 'normal',
                    color: '#111',
                    lineHeight: 1.2,
                    whiteSpace: 'pre',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {node.data?.content || ''}
                </span>
              ) : node.type === 'image' ? (
                <span style={{ fontSize: '9px', color: 'rgba(0,0,0,0.4)', padding: '1px' }}>
                  {node.name}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
