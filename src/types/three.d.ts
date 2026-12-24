declare module 'three' {
  export class Scene {
    add(mesh: Mesh): void;
    remove(mesh: Mesh): void;
  }
  export class OrthographicCamera {
    constructor(left: number, right: number, top: number, bottom: number, near: number, far: number);
  }
  export class WebGLRenderer {
    constructor(options?: { canvas: HTMLCanvasElement });
    setPixelRatio(value: number): void;
    setClearColor(color: number, alpha: number): void;
    setSize(width: number, height: number, updateStyle?: boolean): void;
    render(scene: Scene, camera: OrthographicCamera): void;
    dispose(): void;
  }
  export class Mesh {
    constructor(geometry: BufferGeometry, material: RawShaderMaterial);
    geometry: BufferGeometry;
    material: RawShaderMaterial;
  }
  export class BufferAttribute {
    constructor(array: Float32Array, itemSize: number);
  }
  export class BufferGeometry {
    setAttribute(name: string, attribute: BufferAttribute): void;
    dispose(): void;
  }
interface Uniforms {
  [key: string]: { value: unknown };
}

interface RawShaderMaterialOptions {
  vertexShader: string;
  fragmentShader: string;
  uniforms: Uniforms;
  side: number;
}

  export class RawShaderMaterial {
    constructor(options?: RawShaderMaterialOptions);
    dispose(): void;
  }

  export class Material {}

  export const DoubleSide: number;
}
