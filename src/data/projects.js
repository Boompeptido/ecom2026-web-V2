
const projects = [
    {
        id: 1,
        slug: 'battery-charger-controller',
        title: 'Battery Charger Controller',
        category: 'Embedded System',
        shortDescription: 'ออกแบบระบบควบคุมเครื่องชาร์จแบตเตอรี่',
        description: 'พัฒนาระบบควบคุมเครื่องชาร์จแบตเตอรี่ โดยใช้ไมโครคอนโทรลเลอร์ควบคุมกระบวนการชาร์จ พร้อมระบบตรวจสอบแรงดันและกระแสไฟฟ้า',
        cover: '/portfolio/charger/cover.jpg',

        images: [
            '/portfolio/charger/cover.jpg',
            '/portfolio/charger/pcb-top.jpg',
            '/portfolio/charger/pcb-bottom.jpg',
            '/portfolio/charger/assembly.jpg'
        ],

        schematic: '/portfolio/charger/schematic.jpg',

        client: 'Custom Electronics Project',
        year: '2026',
        status: 'Completed',

        technologies: [
            'STM32',
            'Embedded C',
            'PID Control',
            'ADC'
        ],

        components: [
            { name: 'STM32 Microcontroller', quantity: '1' },
            { name: 'MOSFET', quantity: '4' },
            { name: 'Current Sensor', quantity: '1' },
            { name: 'Voltage Divider', quantity: '1' }
        ],

        features: [
            'ระบบควบคุมแรงดันและกระแสไฟฟ้า',
            'ระบบตรวจสอบสถานะแบตเตอรี่',
            'ระบบควบคุมการชาร์จแบบ CC/CV',
            'ระบบป้องกันแรงดันและกระแสเกิน'
        ]
    },

    {
        id: 2,
        slug: 'pcb-design-development',
        title: 'PCB Design & Development',
        category: 'PCB Design',
        shortDescription: 'ออกแบบ PCB และวงจรอิเล็กทรอนิกส์',
        description: 'ออกแบบวงจรอิเล็กทรอนิกส์และแผ่นวงจรPCB ตั้งแต่การออกแบบSchematic ไปจนถึงการจัดวางอุปกรณ์และเตรียมไฟล์สำหรับการผลิต โดยทีมวิศวกรประสบการณ์กว่า 12ปี',
        cover: '/portfolio/pcb/cover.jpg',

        images: [
            '/portfolio/pcb/cover.jpg',
            '/portfolio/pcb/top.jpg',
            '/portfolio/pcb/bottom.jpg'
        ],

        schematic: '/portfolio/pcb/schematic.jpg',

        client: 'Custom Electronics Project',
        year: '2026',
        status: 'Completed',

        technologies: [
            'Altium Designer',
            'PCB Layout',
            'Schematic Design'
        ],

        components: [
            { name: 'Microcontroller', quantity: '1' },
            { name: 'Resistors', quantity: 'Multiple' },
            { name: 'Capacitors', quantity: 'Multiple' },
            { name: 'Connectors', quantity: 'Multiple' }
        ],

        features: [
            'ออกแบบวงจร Schematic',
            'ออกแบบ PCB Layout',
            'จัดวางอุปกรณ์อิเล็กทรอนิกส์',
            'เตรียม Gerber และ BOM สำหรับผลิต'
        ]
    },

    {
        id: 3,
        slug: 'esp32-web-dashboard',
        title: 'ESP32 Web Dashboard',
        category: 'Firmware',
        shortDescription: 'ระบบแสดงผลและควบคุมผ่าน Web Interface',
        description: 'พัฒนาระบบ Embedded System ที่เชื่อมต่อกับ Web Dashboard เพื่อแสดงข้อมูลและสั่งงานอุปกรณ์ผ่านเครือข่าย',
        cover: '/portfolio/esp32/cover.jpg',

        images: [
            '/portfolio/esp32/cover.jpg',
            '/portfolio/esp32/board.jpg',
            '/portfolio/esp32/dashboard.jpg'
        ],

        schematic: '/portfolio/esp32/schematic.jpg',

        client: 'Custom Electronics Project',
        year: '2026',
        status: 'Completed',

        technologies: [
            'ESP32',
            'Embedded C',
            'React',
            'WebSocket'
        ],

        components: [
            { name: 'ESP32 WROOM', quantity: '1' },
            { name: 'Power Supply', quantity: '1' },
            { name: 'Display', quantity: '1' }
        ],

        features: [
            'รับส่งข้อมูลผ่าน Wi-Fi',
            'แสดงผลข้อมูลแบบ Real-time',
            'ควบคุมอุปกรณ์ผ่านเว็บไซต์',
            'เชื่อมต่อ WebSocket'
        ]
    }
]

export default projects
