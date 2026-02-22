export interface NetworkNode {
  x: number;
  y: number;
  z: number;
  layer: number;
  index: number;
}

export interface NetworkConnection {
  from: number;
  to: number;
  weight: number;
}

export function buildNetwork(
  layers: number[],
  width: number = 4,
  height: number = 3
): { nodes: NetworkNode[]; connections: NetworkConnection[] } {
  const nodes: NetworkNode[] = [];
  const connections: NetworkConnection[] = [];

  const layerSpacing = width / (layers.length - 1);
  const startX = -width / 2;

  let nodeIndex = 0;
  for (let l = 0; l < layers.length; l++) {
    const count = layers[l];
    const x = startX + l * layerSpacing;
    const nodeSpacing = height / (count + 1);
    const startY = -height / 2;

    for (let n = 0; n < count; n++) {
      const y = startY + nodeSpacing * (n + 1);
      nodes.push({ x, y, z: 0, layer: l, index: nodeIndex });
      nodeIndex++;
    }
  }

  // Connect adjacent layers
  for (let i = 0; i < nodes.length; i++) {
    for (let j = 0; j < nodes.length; j++) {
      if (nodes[j].layer === nodes[i].layer + 1) {
        connections.push({
          from: i,
          to: j,
          weight: 0.3 + Math.random() * 0.7,
        });
      }
    }
  }

  return { nodes, connections };
}
