// World distances are in metres. The car's local forward axis is -Z.
export const vehicles = {
  pickup: { color: '#ae5039', roof: '#e8d1a2', length: 4.4, height: 0.93, acceleration: 6.8, limit: 15, turn: .49 },
  classic: { color: '#398779', roof: '#f2dfb7', length: 4.1, height: .79, acceleration: 8.2, limit: 17, turn: .55 },
  sport: { color: '#ec9e2f', roof: '#3a494b', length: 4, height: .64, acceleration: 11, limit: 22, turn: .59 },
};

export function stepDrive(state, input, car, obstacles, dt) {
  const { x, z, angle, speed } = state;
  const offRoad = Math.abs(x) > 5 && Math.abs(z) > 5;
  const target = input.throttle > 0 ? car.limit * (offRoad ? .6 : 1) : input.throttle < 0 ? -4.5 : 0;
  const braking = speed * input.throttle < 0;
  const rate = braking ? 18 : input.throttle ? car.acceleration : 2.6 + Math.abs(speed) * .17;
  const velocity = speed + Math.sign(target - speed) * Math.min(Math.abs(target - speed), rate * dt);
  state.steer += (input.steer - state.steer) * (1 - Math.exp(-8 * dt));
  const steering = state.steer * car.turn / (1 + Math.abs(velocity) * .045);
  const yaw = angle + velocity / 2.7 * Math.tan(steering) * dt;
  const dx = x - Math.sin(yaw) * velocity * dt;
  const dz = z - Math.cos(yaw) * velocity * dt;
  // Two circles approximate the bumpers, including when reversing into a corner.
  const blocked = [-1, 1].some(end => {
    const offset = end * (car.length / 2 - .85);
    const px = dx + offset * Math.sin(yaw), pz = dz + offset * Math.cos(yaw);
    if (Math.max(Math.abs(px), Math.abs(pz)) > 51) return true;
    return obstacles.some(o => {
      const gapX = Math.max(Math.abs(px - o.x) - o.w / 2, 0);
      const gapZ = Math.max(Math.abs(pz - o.z) - o.d / 2, 0);
      return gapX * gapX + gapZ * gapZ < .85 ** 2;
    });
  });
  if (!blocked) Object.assign(state, { x: dx, z: dz, angle: yaw });
  state.speed = blocked ? 0 : velocity;
  return braking;
}

export function buildVehicle(T, type) {
  const spec = vehicles[type], root = new T.Group(), shell = new T.Group();
  root.add(shell);
  const materials = new Map();
  function material(color) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: .6, flatShading: true }));
    return materials.get(color);
  }
  function part(w,h,d,x,y,z,color,parent=shell) {
    const mesh = new T.Mesh(new T.BoxGeometry(w,h,d),material(color));
    mesh.position.set(x,y,z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }
  const h = spec.height, end = spec.length / 2, chrome = '#cbc6ae', glass = '#385968';
  const cabZ = type === 'pickup' ? -.43 : .08;
  const cabLength = type === 'pickup' ? 1.45 : 1.95;
  part(1.86,.48,spec.length,0,h,0,spec.color);
  part(1.7,.15,spec.length-.15,0,h-.27,0,'#444744');
  // A tapered cabin gives the glass a raked windshield and a narrower roof.
  const cabinGeometry = new T.BoxGeometry(1.66,.62,cabLength);
  const vertices = cabinGeometry.attributes.position;
  for (let i=0; i<vertices.count; i++) if (vertices.getY(i)>0) {
    vertices.setX(i,vertices.getX(i)*.86);
    vertices.setZ(i,vertices.getZ(i)*.69+.07);
  }
  cabinGeometry.computeVertexNormals();
  const cabin = new T.Mesh(cabinGeometry, material(glass));
  cabin.position.set(0,h+.52,cabZ);
  shell.add(cabin);
  part(1.49,.1,cabLength*.73,0,h+.85,cabZ+.07,spec.roof);
  for (const side of [-1,1]) {
    part(.06,.51,.08,side*.79,h+.5,cabZ,spec.roof);
    part(.21,.14,.21,side*.97,h+.44,cabZ-.42,spec.color);
    part(.33,.16,.055,side*.62,h,-end,'#ffebb3');
    part(.3,.15,.055,side*.69,h,end,'#b23427');
  }
  part(.87,.19,.06,0,h,-end,'#3a4141');
  for(const side of [-1,1]) part(1.88,.13,.13,0,h-.18,side*end,chrome);
  if (type === 'pickup') {
    part(1.45,.06,1.27,0,h+.25,1.35,'#473f37');
    for (const side of [-1,1]) part(.13,.23,1.5,side*.83,h+.33,1.38,spec.color);
    part(1.65,.21,.12,0,h+.31,end-.08,spec.color);
  } else if (type === 'sport') {
    for(const side of [-1,1]) part(.09,.18,.1,side*.62,h+.31,end-.25,'#343e40');
    part(1.93,.1,.31,0,h+.43,end-.25,'#343e40');
  } else part(.13,.045,.85,0,h+.26,-1.5,chrome);
  const wheels=[];
  for(const side of [-1,1]) for(const axle of [-1,1]) {
    const pivot = new T.Group(), wheel = new T.Group();
    pivot.position.set(side*.9,.39,axle*(end-.72));
    root.add(pivot); pivot.add(wheel);
    for(const [radius,width,color,shift] of [[.38,.24,'#282c2c',0],[.22,.025,chrome,.13],[.12,.03,'#515c5d',.15]]) {
      const disc = new T.Mesh(new T.CylinderGeometry(radius,radius,width,14),material(color));
      disc.rotation.z=Math.PI/2; disc.position.x=shift*side; wheel.add(disc);
    }
    wheels.push({pivot,wheel,front:axle<0});
  }
  return { root, shell, wheels };
}
