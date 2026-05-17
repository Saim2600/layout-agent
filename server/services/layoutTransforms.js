/**
 * Resize the artboard and recompute all child positions from normalized coords.
 * This is the safest way to handle aspect ratio conversions.
 */
export function resizeArtboard(layout, newWidth, newHeight) {
  const updated = structuredClone(layout);
  const rootId = updated.rootNodes[0];
  const artboard = updated.nodes[rootId];

  artboard.width = newWidth;
  artboard.height = newHeight;

  (artboard.children || []).forEach((childId) => {
    const node = updated.nodes[childId];
    if (!node) return;

    node.x = node.nx * newWidth;
    node.y = node.ny * newHeight;
    node.width = node.nw * newWidth;
    node.height = node.nh * newHeight;

    // Update font size proportionally
    if (node.fontSizeRatio && node.style?.visual?.fontSize !== undefined) {
      node.style.visual.fontSize = Math.round(node.fontSizeRatio * newWidth);
    }
  });

  return updated;
}

/**
 * Move a node to a named position or by delta.
 * position: 'top' | 'bottom' | 'center' | 'left' | 'right' | { dy: number }
 */
export function moveNode(layout, nodeId, position) {
  const updated = structuredClone(layout);
  const rootId = updated.rootNodes[0];
  const artboard = updated.nodes[rootId];
  const node = updated.nodes[nodeId];
  if (!node) return updated;

  const W = artboard.width;
  const H = artboard.height;

  if (position === 'top') {
    node.ny = 0.03;
    node.y = node.ny * H;
  } else if (position === 'bottom') {
    node.ny = Math.min(0.92, 1 - node.nh - 0.02);
    node.y = node.ny * H;
  } else if (position === 'center') {
    node.nx = 0.5 - node.nw / 2;
    node.x = node.nx * W;
  } else if (position === 'left') {
    node.nx = 0.02;
    node.x = node.nx * W;
  } else if (position === 'right') {
    node.nx = 1 - node.nw - 0.02;
    node.x = node.nx * W;
  } else if (position?.dy) {
    node.ny = Math.max(0, Math.min(0.95, node.ny + position.dy));
    node.y = node.ny * H;
  }

  return updated;
}

/**
 * Scale a node's size by a factor.
 */
export function resizeNode(layout, nodeId, scale) {
  const updated = structuredClone(layout);
  const rootId = updated.rootNodes[0];
  const artboard = updated.nodes[rootId];
  const node = updated.nodes[nodeId];
  if (!node) return updated;

  node.nw *= scale;
  node.nh *= scale;
  node.width = node.nw * artboard.width;
  node.height = node.nh * artboard.height;

  if (node.style?.visual?.fontSize) {
    node.style.visual.fontSize = Math.round(node.style.visual.fontSize * scale);
  }

  return updated;
}

/**
 * Validate that a layout object has the required structure.
 */
export function validateLayout(layout) {
  if (!layout || typeof layout !== 'object') throw new Error('Layout must be an object');
  if (!Array.isArray(layout.rootNodes) || layout.rootNodes.length === 0)
    throw new Error('rootNodes must be a non-empty array');
  if (typeof layout.nodes !== 'object' || layout.nodes === null)
    throw new Error('nodes must be an object');

  for (const id of layout.rootNodes) {
    const node = layout.nodes[id];
    if (!node) throw new Error(`Root node "${id}" not found in nodes`);
    if (!Array.isArray(node.children)) throw new Error(`Root node "${id}" must have a children array`);
  }

  return true;
}
