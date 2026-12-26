makeLesson("S164", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Kẻ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Kẻ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -55,
        -100
      ],
      [
        "down"
      ],
      [
        "go",
        -55,
        100
      ],
      [
        "up"
      ],
      [
        "go",
        55,
        100
      ],
      [
        "down"
      ],
      [
        "go",
        55,
        -100
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        7
      ],
      "kind": "variable",
      "wrong": [
        "down"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 55,
    "y": -100,
    "lines": 2,
    "penLength": 400,
    "minY": -100,
    "maxY": 100,
    "maxX": 55
  },
  "hint": "Làn rộng:Đổi hai x thành -70 và 70.",
  "positions": [
    [
      -55,
      -100
    ],
    [
      -165,
      -115
    ],
    [
      155,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    15,
    28,
    28
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Xe: Bút kẻ làn đứng đầu từ x=-55,y=-100 đến y=100. Nhấc bút, dịch ngang về x=55 và kẻ làn thứ hai từ trên xuống. Không có nét nối ngang. Bấm lại để vẽ lại, cờ xanh xóa.",
    "call": "Giữa hai làn không có nét nối",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "x": 55,
          "y": -100,
          "lines": 2,
          "penLength": 400,
          "minY": -100,
          "maxY": 100,
          "maxX": 55
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "lines": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "x": 55,
          "y": -100,
          "lines": 2,
          "penLength": 400
        }
      }
    ]
  },
  "pen": true
});
