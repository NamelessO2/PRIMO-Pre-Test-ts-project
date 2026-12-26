# Merge Sorted Arrays (TypeScript)

โปรเจกต์ TypeScript พร้อม Unit Test สำหรับฟังก์ชัน `merge(collection_1, collection_2, collection_3)` ที่รวม array 3 ตัวให้เรียงลำดับจากน้อยไปมาก โดย**ไม่ใช้ฟังก์ชัน `sort`**

## เงื่อนไขจากโจทย์
- `collection_1` และ `collection_2` เรียงจากน้อยไปมาก (`min(0)` → `max`)
- `collection_3` เรียงจากมากไปน้อย (`max` → `min(0)`)
- คืนค่าเป็น array ใหม่ที่เรียงจากน้อยไปมาก โดยไม่แก้ไข array ต้นฉบับ
- ห้ามใช้ฟังก์ชัน `sort` ใดๆ

## แนวคิดที่ใช้
ใช้เทคนิค **3-pointer** ไล่เทียบค่าทั้ง 3 array พร้อมกันในรอบเดียว:
- ให้ `i` และ `j` เดินจากหน้าไปหลังของ `collection_1` และ `collection_2`
- ให้ `k` เดินจากหลังไปหน้าของ `collection_3` (เพราะเรียงจากมากไปน้อยอยู่แล้ว)
- หยิบค่าที่น้อยที่สุดในแต่ละรอบใส่ `result` จนครบทุกตัว

Time & Space Complexity: **O(n₁ + n₂ + n₃)**

## โครงสร้างโปรเจกต์
```text
├── src/
│   ├── merge.ts        # ฟังก์ชัน merge
│   └── index.ts        # ตัวอย่างการเรียกใช้งาน
├── test/
│   └── merge.test.ts   # unit test (Vitest)
├── package.json
└── tsconfig.json
```

## วิธีติดตั้ง Dependencies
```bash
npm install
```

## วิธีรันโค้ดตัวอย่าง
```bash
npm start
```

## วิธีรัน Unit Test
```bash
npm test
```

## วิธี Build
```bash
npm run build
```
