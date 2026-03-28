/* Sun Corona - pass-through component */
AFRAME.registerComponent('sun-corona', {
  init() {
    // Component is rendered by sun-glow, this is a placeholder
  }
});

/* Planet Labels */
AFRAME.registerComponent('planet-label', {
  schema: {
    text: {type:'string', default:'Planet'},
    offset: {type:'number', default:1.5}
  },
  init() {
    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#64ffda';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.data.text, 128, 64);
    
    const tex = new THREE.CanvasTexture(canvas);
    const geo = new THREE.PlaneGeometry(2, 1);
    const mat = new THREE.MeshBasicMaterial({map:tex, transparent:true, depthWrite:false});
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = this.data.offset;
    mesh.renderOrder = 1;
    this.el.object3D.add(mesh);
  }
});

/* Atmosphere Breathing Effect */
AFRAME.registerComponent('atmosphere-breathe', {
  schema: {
    min: {type:'number', default:0.08},
    max: {type:'number', default:0.14},
    dur: {type:'number', default:3400}
  },
  tick(t) {
    const {min, max, dur} = this.data;
    const cycle = (t % dur) / dur;
    const opacity = min + (max - min) * (Math.sin(cycle * Math.PI * 2) * 0.5 + 0.5);
    if (this.el.components.material && this.el.components.material.material) {
      this.el.components.material.material.opacity = opacity;
    }
  }
});

/* Saturn Rings */
AFRAME.registerComponent('saturn-rings', {
  schema: {
    innerRadius: {type:'number', default:2.1},
    outerRadius: {type:'number', default:4.4},
    segments: {type:'int', default:128}
  },
  init() {
    const {innerRadius, outerRadius, segments} = this.data;
    const geo = new THREE.RingGeometry(innerRadius, outerRadius, segments);
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 512, 128);
    grad.addColorStop(0, 'rgba(200,180,140,0.4)');
    grad.addColorStop(0.5, 'rgba(220,200,160,0.6)');
    grad.addColorStop(1, 'rgba(200,180,140,0.3)');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,512,128);
    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.MeshStandardMaterial({map:tex, transparent:true, side:THREE.DoubleSide, metalness:0.1, roughness:0.8});
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = 0.4;
    this.el.object3D.add(mesh);
  }
});

/* Camera Drift */
AFRAME.registerComponent('camera-drift', {
  schema: {
    amplitude: {type:'number', default:0.3},
    speed: {type:'number', default:0.0007}
  },
  tick(t) {
    const {amplitude, speed} = this.data;
    const x = Math.sin(t * speed * 0.5) * amplitude;
    const y = Math.cos(t * speed * 0.7) * amplitude * 0.5;
    this.el.object3D.position.x = x;
    this.el.object3D.position.y = 12 + y;
  }
});
