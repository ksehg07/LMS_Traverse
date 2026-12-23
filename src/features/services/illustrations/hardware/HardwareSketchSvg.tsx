import { isoBox, isoDelta, isoPath, isoPlane, isoProject, type IsoProjection } from "../shared/isometric";
import SketchDefs from "../shared/SketchDefs";

const WS_PROJ: IsoProjection = {
  originX: 420,
  originY: 335,
  scale: 0.92,
};

const TOPO_PROJ: IsoProjection = {
  originX: 420,
  originY: 335,
  scale: 1,
};

// Local 3D CAD coordinates for Workstation Assembly (Stage 02)
const PCB = { x: -108, y: -92, z: 18, w: 216, d: 184, h: 6 };
const SOCKET = { x: -46, y: -40, z: 24, w: 62, d: 62, h: 4 };
const CPU = { x: -39, y: -33, z: 28, w: 48, d: 48, h: 5 };
const CPU_IHS = { x: -32, y: -26, z: 33, w: 34, d: 34, h: 4 };
const RAM_SLOT_1 = { x: 44, y: -54, z: 24, w: 9, d: 108, h: 4 };
const RAM_SLOT_2 = { x: 60, y: -54, z: 24, w: 9, d: 108, h: 4 };
const RAM_1 = { x: 45, y: -52, z: 28, w: 7, d: 104, h: 24 };
const RAM_2 = { x: 61, y: -52, z: 28, w: 7, d: 104, h: 24 };
const NVME = { x: -64, y: 42, z: 24, w: 74, d: 20, h: 4 };
const COOLER_BASE = { x: -42, y: -36, z: 37, w: 54, d: 54, h: 40 };
const COOLER_FAN = { x: 12, y: -34, z: 40, w: 10, d: 48, h: 36 };
const PSU = { x: -106, y: -90, z: -36, w: 94, d: 80, h: 44 };
const CHASSIS = { x: -124, y: -108, z: -42, w: 248, d: 216, h: 142 };

export const HW_ASSEMBLY_OFFSETS = {
  cpuExploded: isoDelta(0, 0, 124, WS_PROJ.scale),
  ram1Exploded: isoDelta(0, 0, 108, WS_PROJ.scale),
  ram2Exploded: isoDelta(0, 0, 134, WS_PROJ.scale),
  storageExploded: isoDelta(-26, 48, 86, WS_PROJ.scale),
  coolerExploded: isoDelta(0, 0, 168, WS_PROJ.scale),
  psuExploded: isoDelta(-82, 24, -68, WS_PROJ.scale),
  enclosureExploded: isoDelta(0, 0, 88, WS_PROJ.scale),
} as const;

export default function HardwareSketchSvg() {
  // Stage 01 & 02 Workstation Geometry
  const footprintGuide = isoPlane(-136, -118, -46, 272, 236, WS_PROJ);
  const axisX = isoPath([{ x: -175, y: 0, z: -46 }, { x: 175, y: 0, z: -46 }], WS_PROJ);
  const axisY = isoPath([{ x: 0, y: -155, z: -46 }, { x: 0, y: 155, z: -46 }], WS_PROJ);

  const pcbBox = isoBox(PCB.x, PCB.y, PCB.z, PCB.w, PCB.d, PCB.h, WS_PROJ);
  const vrmBlock = isoBox(-90, -58, 24, 20, 88, 15, WS_PROJ);
  const ioShroud = isoBox(-96, -84, 24, 42, 18, 20, WS_PROJ);
  const pcieSlot = isoBox(-74, 70, 24, 112, 8, 5, WS_PROJ);
  const socketBox = isoBox(SOCKET.x, SOCKET.y, SOCKET.z, SOCKET.w, SOCKET.d, SOCKET.h, WS_PROJ);
  const cpuBox = isoBox(CPU.x, CPU.y, CPU.z, CPU.w, CPU.d, CPU.h, WS_PROJ);
  const cpuIhsBox = isoBox(CPU_IHS.x, CPU_IHS.y, CPU_IHS.z, CPU_IHS.w, CPU_IHS.d, CPU_IHS.h, WS_PROJ);
  const slot1Box = isoBox(RAM_SLOT_1.x, RAM_SLOT_1.y, RAM_SLOT_1.z, RAM_SLOT_1.w, RAM_SLOT_1.d, RAM_SLOT_1.h, WS_PROJ);
  const slot2Box = isoBox(RAM_SLOT_2.x, RAM_SLOT_2.y, RAM_SLOT_2.z, RAM_SLOT_2.w, RAM_SLOT_2.d, RAM_SLOT_2.h, WS_PROJ);
  const ram1Box = isoBox(RAM_1.x, RAM_1.y, RAM_1.z, RAM_1.w, RAM_1.d, RAM_1.h, WS_PROJ);
  const ram2Box = isoBox(RAM_2.x, RAM_2.y, RAM_2.z, RAM_2.w, RAM_2.d, RAM_2.h, WS_PROJ);
  const nvmeBox = isoBox(NVME.x, NVME.y, NVME.z, NVME.w, NVME.d, NVME.h, WS_PROJ);
  const coolerBox = isoBox(COOLER_BASE.x, COOLER_BASE.y, COOLER_BASE.z, COOLER_BASE.w, COOLER_BASE.d, COOLER_BASE.h, WS_PROJ);
  const coolerFanBox = isoBox(COOLER_FAN.x, COOLER_FAN.y, COOLER_FAN.z, COOLER_FAN.w, COOLER_FAN.d, COOLER_FAN.h, WS_PROJ);
  const psuBox = isoBox(PSU.x, PSU.y, PSU.z, PSU.w, PSU.d, PSU.h, WS_PROJ);
  const chassisBox = isoBox(CHASSIS.x, CHASSIS.y, CHASSIS.z, CHASSIS.w, CHASSIS.d, CHASSIS.h, WS_PROJ);

  const busTraces = [
    isoPath([{ x: 16, y: -20, z: 24.5 }, { x: 30, y: -20, z: 24.5 }, { x: 44, y: -28, z: 24.5 }], WS_PROJ),
    isoPath([{ x: 16, y: -6, z: 24.5 }, { x: 32, y: -6, z: 24.5 }, { x: 44, y: -12, z: 24.5 }], WS_PROJ),
    isoPath([{ x: -24, y: 22, z: 24.5 }, { x: -24, y: 34, z: 24.5 }, { x: -24, y: 42, z: 24.5 }], WS_PROJ),
  ];

  // Cooler fin lines
  const coolerFinLines = [0, 10, 20, 30].map((dz) =>
    isoPath(
      [
        { x: COOLER_BASE.x, y: COOLER_BASE.y + COOLER_BASE.d, z: COOLER_BASE.z + 6 + dz },
        { x: COOLER_BASE.x + COOLER_BASE.w, y: COOLER_BASE.y + COOLER_BASE.d, z: COOLER_BASE.z + 6 + dz },
        { x: COOLER_BASE.x + COOLER_BASE.w, y: COOLER_BASE.y, z: COOLER_BASE.z + 6 + dz },
      ],
      WS_PROJ,
    ),
  );

  // Stage 03: Networking Topology (Router, Switch, AP, Workstation 2)
  const switchBox = isoBox(-35, -35, 10, 110, 56, 18, TOPO_PROJ);
  const routerBox = isoBox(-180, -110, 24, 72, 48, 20, TOPO_PROJ);
  const apBox = isoBox(-255, -24, 88, 48, 48, 12, TOPO_PROJ);
  const ws2TowerBox = isoBox(120, 130, -32, 68, 52, 66, TOPO_PROJ);
  const ws2DisplayBox = isoBox(132, 82, 22, 54, 8, 40, TOPO_PROJ);

  // Networking connection paths
  const switchOrigin = isoProject(20, -7, 19, TOPO_PROJ);
  const routerPort = isoProject(-108, -86, 32, TOPO_PROJ);
  const apPort = isoProject(-231, 0, 88, TOPO_PROJ);
  const ws1NetworkPort = isoProject(245, 452, 0, { originX: 0, originY: 0, scale: 1 });
  const ws2NetworkPort = isoProject(120, 156, -12, TOPO_PROJ);

  const linkRouterToSwitch = `M ${routerPort.x} ${routerPort.y} L ${routerPort.x + 28} ${routerPort.y + 18} L ${switchOrigin.x - 42} ${switchOrigin.y}`;
  const linkSwitchToAp = `M ${switchOrigin.x - 42} ${switchOrigin.y - 6} L ${apPort.x + 24} ${apPort.y + 24} L ${apPort.x} ${apPort.y}`;
  const linkSwitchToWs1 = `M ${switchOrigin.x - 10} ${switchOrigin.y + 10} L ${switchOrigin.x - 75} ${switchOrigin.y + 52} L ${ws1NetworkPort.x} ${ws1NetworkPort.y}`;
  const linkSwitchToWs2 = `M ${switchOrigin.x + 36} ${switchOrigin.y + 12} L ${ws2NetworkPort.x - 35} ${ws2NetworkPort.y - 30} L ${ws2NetworkPort.x} ${ws2NetworkPort.y}`;

  // Stage 04: Server & Storage Infrastructure (Upper-Right Zone)
  const serverRackBox = isoBox(145, -210, 4, 118, 92, 168, TOPO_PROJ);
  const serverBlade1 = isoBox(152, -202, 120, 104, 76, 28, TOPO_PROJ);
  const serverBlade2 = isoBox(152, -202, 82, 104, 76, 28, TOPO_PROJ);
  const serverBlade3 = isoBox(152, -202, 44, 104, 76, 28, TOPO_PROJ);
  const nasBox = isoBox(285, -155, -20, 74, 68, 86, TOPO_PROJ);

  const switchServerPort = isoProject(75, -16, 20, TOPO_PROJ);
  const serverRackPort = isoProject(145, -164, 58, TOPO_PROJ);
  const serverToNasStart = isoProject(263, -152, 48, TOPO_PROJ);
  const nasPort = isoProject(285, -124, 24, TOPO_PROJ);

  const linkSwitchToServer = `M ${switchServerPort.x} ${switchServerPort.y} L ${switchServerPort.x + 32} ${switchServerPort.y - 26} L ${serverRackPort.x} ${serverRackPort.y}`;
  const linkServerToNas = `M ${serverToNasStart.x} ${serverToNasStart.y} L ${nasPort.x} ${nasPort.y}`;

  // Stage 05: Maintenance & Diagnostic Nodes
  const diagNodes = [
    isoProject(245, 420, 0, { originX: 0, originY: 0 }),
    isoProject(20, -7, 28, TOPO_PROJ),
    isoProject(204, -164, 174, TOPO_PROJ),
    isoProject(322, -121, 68, TOPO_PROJ),
  ];

  const apCenter = isoProject(-231, 0, 102, TOPO_PROJ);

  return (
    <svg
      viewBox="0 0 840 620"
      className="h-full w-full select-none"
      role="img"
      aria-label="Progressive isometric engineering blueprint of hardware planning, workstation assembly, networking, server storage, and maintenance"
    >
      <SketchDefs prefix="hw" />

      {/* Architectural drafting grid */}
      <rect x="0" y="0" width="840" height="620" fill="url(#hw-draft-grid)" opacity="0.7" />

      {/* Stage 01: Construction & Planning Frame */}
      <g id="hw-construction-lines">
        <path d={axisX} fill="none" stroke="#3f3f46" strokeWidth="0.9" strokeDasharray="4 4" />
        <path d={axisY} fill="none" stroke="#3f3f46" strokeWidth="0.9" strokeDasharray="4 4" />
        <path
          d={footprintGuide}
          pathLength={100}
          fill="none"
          stroke="#52525b"
          strokeWidth="1"
          strokeDasharray="100"
          className="hw-draw-stroke"
        />
      </g>

      {/* Stage 02: Workstation Assembly Group (scales into lower-left node in Stage 03) */}
      <g id="hw-workstation-group">
        {/* Power Supply Unit */}
        <g id="hw-psu">
          <path d={psuBox.top} fill="#09090b" />
          <path d={psuBox.left} fill="url(#hw-hatch-dense)" />
          <path d={psuBox.right} fill="#18181b" />
          <path d={psuBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.2" strokeDasharray="100" className="hw-draw-stroke" />
        </g>

        {/* Motherboard PCB + Socket + Slots */}
        <g id="hw-motherboard">
          <path d={pcbBox.top} fill="#09090b" fillOpacity="0.92" />
          <path d={pcbBox.left} fill="url(#hw-hatch)" />
          <path d={pcbBox.right} fill="#18181b" fillOpacity="0.95" />
          <path d={pcbBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" className="hw-draw-stroke" />

          <path d={vrmBlock.top} fill="#18181b" />
          <path d={vrmBlock.left} fill="url(#hw-hatch-dense)" />
          <path d={vrmBlock.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1" strokeDasharray="100" className="hw-draw-stroke" />

          <path d={ioShroud.top} fill="#18181b" />
          <path d={ioShroud.left} fill="url(#hw-hatch)" />
          <path d={ioShroud.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1" strokeDasharray="100" className="hw-draw-stroke" />

          <path d={pcieSlot.top} fill="#09090b" />
          <path d={pcieSlot.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="0.95" strokeDasharray="100" className="hw-draw-stroke" />

          <path d={socketBox.top} fill="#09090b" />
          <path d={socketBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeOpacity="0.85" strokeWidth="1.1" strokeDasharray="100" className="hw-draw-stroke" />

          <path d={slot1Box.top} fill="#18181b" />
          <path d={slot1Box.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="0.95" strokeDasharray="100" className="hw-draw-stroke" />
          <path d={slot2Box.top} fill="#18181b" />
          <path d={slot2Box.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="0.95" strokeDasharray="100" className="hw-draw-stroke" />

          {busTraces.map((trace, index) => (
            <path key={index} d={trace} pathLength={100} fill="none" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="100" className="hw-draw-trace" />
          ))}
        </g>

        {/* Storage Device (M.2 NVMe) */}
        <g id="hw-storage">
          <path d={nvmeBox.top} fill="#18181b" />
          <path d={nvmeBox.left} fill="url(#hw-hatch-emerald)" />
          <path d={nvmeBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.15" strokeDasharray="100" className="hw-draw-stroke" />
        </g>

        {/* Processor (CPU + IHS) */}
        <g id="hw-cpu">
          <path d={cpuBox.top} fill="#18181b" />
          <path d={cpuBox.left} fill="url(#hw-hatch-emerald)" />
          <path d={cpuBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="hw-draw-stroke" />
          <path d={cpuIhsBox.top} fill="#27272a" fillOpacity="0.75" />
          <path d={cpuIhsBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.15" strokeDasharray="100" className="hw-draw-stroke" />
        </g>

        {/* RAM Modules */}
        <g id="hw-ram-1">
          <path d={ram1Box.top} fill="#27272a" />
          <path d={ram1Box.left} fill="url(#hw-hatch-dense)" />
          <path d={ram1Box.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.2" strokeDasharray="100" className="hw-draw-stroke" />
        </g>
        <g id="hw-ram-2">
          <path d={ram2Box.top} fill="#27272a" />
          <path d={ram2Box.left} fill="url(#hw-hatch-emerald)" />
          <path d={ram2Box.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.2" strokeDasharray="100" className="hw-draw-stroke" />
        </g>

        {/* Cooling Tower Assembly */}
        <g id="hw-cooler">
          <path d={coolerBox.top} fill="#18181b" fillOpacity="0.9" />
          <path d={coolerBox.left} fill="url(#hw-hatch)" />
          <path d={coolerBox.right} fill="#09090b" fillOpacity="0.9" />
          <path d={coolerBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.2" strokeDasharray="100" className="hw-draw-stroke" />
          {coolerFinLines.map((fin, idx) => (
            <path key={idx} d={fin} fill="none" stroke="#71717a" strokeWidth="0.8" />
          ))}
          <path d={coolerFanBox.top} fill="#27272a" fillOpacity="0.85" />
          <path d={coolerFanBox.left} fill="url(#hw-hatch-emerald)" />
          <path d={coolerFanBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.1" strokeDasharray="100" className="hw-draw-stroke" />
        </g>

        {/* Computer Enclosure Wireframe */}
        <g id="hw-enclosure">
          <path d={chassisBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeOpacity="0.75" strokeWidth="1.2" strokeDasharray="100" className="hw-draw-stroke" />
        </g>
      </g>

      {/* Stage 03: Business Networking Topology */}
      <g id="hw-network-group">
        {/* Connection Lines */}
        <g id="hw-net-links">
          <path d={linkRouterToSwitch} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.4" strokeDasharray="100" className="hw-net-link" />
          <path d={linkSwitchToAp} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.3" strokeDasharray="100" className="hw-net-link" />
          <path d={linkSwitchToWs1} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.4" strokeDasharray="100" className="hw-net-link" />
          <path d={linkSwitchToWs2} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.4" strokeDasharray="100" className="hw-net-link" />
        </g>

        {/* Router / Gateway */}
        <g id="hw-router">
          <path d={routerBox.top} fill="#18181b" />
          <path d={routerBox.left} fill="url(#hw-hatch)" />
          <path d={routerBox.right} fill="#09090b" />
          <path d={routerBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.35" strokeDasharray="100" className="hw-net-stroke" />
        </g>

        {/* Managed Switch */}
        <g id="hw-switch">
          <path d={switchBox.top} fill="#18181b" />
          <path d={switchBox.left} fill="url(#hw-hatch-emerald)" />
          <path d={switchBox.right} fill="#09090b" />
          <path d={switchBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.45" strokeDasharray="100" className="hw-net-stroke" />
        </g>

        {/* Wireless Access Point + Signal Arcs */}
        <g id="hw-ap">
          <path d={apBox.top} fill="#18181b" />
          <path d={apBox.left} fill="url(#hw-hatch)" />
          <path d={apBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="hw-net-stroke" />
          <path d={`M ${apCenter.x - 18} ${apCenter.y - 12} Q ${apCenter.x} ${apCenter.y - 26} ${apCenter.x + 18} ${apCenter.y - 12}`} fill="none" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1.1" strokeDasharray="3 3" />
          <path d={`M ${apCenter.x - 28} ${apCenter.y - 22} Q ${apCenter.x} ${apCenter.y - 42} ${apCenter.x + 28} ${apCenter.y - 22}`} fill="none" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
        </g>

        {/* Secondary Workstation */}
        <g id="hw-workstation-2">
          <path d={ws2TowerBox.top} fill="#18181b" />
          <path d={ws2TowerBox.left} fill="url(#hw-hatch)" />
          <path d={ws2TowerBox.right} fill="#09090b" />
          <path d={ws2TowerBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="hw-net-stroke" />
          <path d={ws2DisplayBox.top} fill="#27272a" />
          <path d={ws2DisplayBox.left} fill="url(#hw-hatch-emerald)" />
          <path d={ws2DisplayBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.15" strokeDasharray="100" className="hw-net-stroke" />
        </g>
      </g>

      {/* Stage 04: Server & Centralised Storage Infrastructure */}
      <g id="hw-server-group">
        <g id="hw-server-links">
          <path d={linkSwitchToServer} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.45" strokeDasharray="100" className="hw-srv-link" />
          <path d={linkServerToNas} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.35" strokeDasharray="100" className="hw-srv-link" />
        </g>

        {/* Server Rack Enclosure + Compute Blades */}
        <g id="hw-server-rack">
          <path d={serverRackBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.3" strokeDasharray="100" className="hw-srv-stroke" />
          {[serverBlade3, serverBlade2, serverBlade1].map((blade, index) => (
            <g key={index}>
              <path d={blade.top} fill="#18181b" fillOpacity="0.92" />
              <path d={blade.left} fill="url(#hw-hatch-emerald)" />
              <path d={blade.right} fill="#09090b" />
              <path d={blade.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.2" strokeDasharray="100" className="hw-srv-stroke" />
            </g>
          ))}
        </g>

        {/* NAS & Backup Storage */}
        <g id="hw-nas">
          <path d={nasBox.top} fill="#18181b" />
          <path d={nasBox.left} fill="url(#hw-hatch-dense)" />
          <path d={nasBox.right} fill="#09090b" />
          <path d={nasBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.35" strokeDasharray="100" className="hw-srv-stroke" />
        </g>
      </g>

      {/* Stage 05: Maintenance, Diagnostics & Inspection Overlays */}
      <g id="hw-maintenance-group" className="font-mono text-[9.5px] tracking-[0.18em]">
        {diagNodes.map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="7" fill="none" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx={pt.x} cy={pt.y} r="2.5" fill="#34d399" />
          </g>
        ))}

        <text x="115" y="138" fill="#6ee7b7">WI-FI // AP NODE</text>
        <text x="276" y="108" fill="#a1a1aa">GATEWAY // ROUTER</text>
        <text x="415" y="294" fill="#6ee7b7">CORE SWITCH // LAN</text>
        <text x="580" y="92" fill="#6ee7b7">SERVER RACK // LINUX &amp; WIN</text>
        <text x="720" y="425" fill="#a1a1aa">NAS // BACKUP</text>
        <text x="125" y="545" fill="#6ee7b7">WORKSTATION // AMC MONITORED</text>
      </g>

      {/* Stage 02 Assembly Annotations */}
      <g id="hw-assembly-notes" className="font-mono text-[9.5px] tracking-[0.18em]" fill="#a1a1aa">
        <text x="135" y="485">PCB + PSU + ENCLOSURE</text>
        <text x="145" y="175" fill="#6ee7b7">CPU + THERMAL COOLING</text>
        <text x="575" y="195" fill="#6ee7b7">DUAL DIMM + NVME</text>
      </g>
    </svg>
  );
}
