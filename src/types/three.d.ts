declare module 'three' {
  export class Vector3 {
    x: number;
    y: number;
    z: number;
    set(x: number, y: number, z: number): this;
  }

  export class Euler {
    x: number;
    y: number;
    z: number;
    set(x: number, y: number, z: number, order?: string): this;
  }

  export class Object3D {
    position: Vector3;
    rotation: Euler;
    add(object: Object3D): this;
    remove(object: Object3D): this;
  }

  export class Scene extends Object3D {}

  export class Group extends Object3D {}

  export class Camera extends Object3D {}

  export class OrthographicCamera extends Camera {
    constructor(
      left: number,
      right: number,
      top: number,
      bottom: number,
      near: number,
      far: number
    );
  }

  export class PerspectiveCamera extends Camera {
    aspect: number;
    constructor(fov?: number, aspect?: number, near?: number, far?: number);
    updateProjectionMatrix(): void;
  }

  export class WebGLRenderer {
    domElement: HTMLCanvasElement;
    toneMapping: number;
    toneMappingExposure: number;
    constructor(options?: {
      canvas?: HTMLCanvasElement;
      antialias?: boolean;
      alpha?: boolean;
      powerPreference?: string;
    });
    setPixelRatio(value: number): void;
    setClearColor(color: number, alpha: number): void;
    setSize(width: number, height: number, updateStyle?: boolean): void;
    render(scene: Scene, camera: Camera): void;
    dispose(): void;
  }

  export class Material {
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

  export class RawShaderMaterial extends Material {
    constructor(options?: RawShaderMaterialOptions);
  }

  export class MeshStandardMaterial extends Material {
    constructor(options?: {
      color?: number;
      metalness?: number;
      roughness?: number;
    });
  }

  export class MeshBasicMaterial extends Material {
    constructor(options?: {
      color?: number;
      wireframe?: boolean;
      transparent?: boolean;
      opacity?: number;
    });
  }

  export class BufferAttribute {
    constructor(array: Float32Array, itemSize: number);
  }

  export class BufferGeometry {
    setAttribute(name: string, attribute: BufferAttribute): void;
    dispose(): void;
  }

  export class TorusGeometry extends BufferGeometry {
    constructor(
      radius?: number,
      tube?: number,
      radialSegments?: number,
      tubularSegments?: number
    );
  }

  export class TorusKnotGeometry extends BufferGeometry {
    constructor(
      radius?: number,
      tube?: number,
      tubularSegments?: number,
      radialSegments?: number,
      p?: number,
      q?: number
    );
  }

  export class OctahedronGeometry extends BufferGeometry {
    constructor(radius?: number, detail?: number);
  }

  export class Mesh extends Object3D {
    geometry: BufferGeometry;
    material: Material;
    constructor(geometry: BufferGeometry, material: Material);
  }

  export class Light extends Object3D {}

  export class AmbientLight extends Light {
    constructor(color?: number, intensity?: number);
  }

  export class DirectionalLight extends Light {
    constructor(color?: number, intensity?: number);
  }

  export class PointLight extends Light {
    constructor(color?: number, intensity?: number, distance?: number);
  }

  export class Clock {
    getElapsedTime(): number;
  }

  export const DoubleSide: number;
  export const ACESFilmicToneMapping: number;
}
