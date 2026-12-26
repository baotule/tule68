makeLesson("S165", {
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
      2,
      [
        "click"
      ],
      [
        "send",
        "Gân"
      ]
    ],
    [
      0,
      [
        "receive",
        "Gân"
      ],
      [
        "clear"
      ],
      [
        "penColor",
        "#244c3e"
      ],
      [
        "width",
        3
      ],
      [
        "go",
        0,
        -35
      ],
      [
        "down"
      ],
      [
        "go",
        0,
        35
      ],
      [
        "go",
        0,
        0
      ],
      [
        "go",
        [
          "mx"
        ],
        15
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
        9
      ],
      "kind": "variable",
      "wrong": [
        "go",
        0,
        15
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -45,
    "y": 15,
    "lines": 3,
    "penLength": 152.4341649
  },
  "hint": "Lá rộng:Thêm một chấm xa tâm hơn rồi thử.",
  "positions": [
    [
      0,
      -45
    ],
    [
      -150,
      -100
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    30,
    100
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn chấm trái hoặc phải trên lá. Bút vẽ gân đứng từ y=-35 đến 35, quay về tâm rồi rẽ tới chấm đã chọn. Chọn lại thì xóa nét trước. Cờ xanh xóa.",
    "call": "Nét dừng ở mép lá",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -45,
              15
            ],
            "name": "Lá nhánh"
          }
        ],
        "expect": {
          "x": -45,
          "y": 15,
          "lines": 3,
          "penLength": 152.4341649
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              45,
              15
            ],
            "name": "Lá nhánh"
          }
        ],
        "expect": {
          "x": 45,
          "y": 15,
          "lines": 3,
          "penLength": 152.4341649
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -45,
              15
            ],
            "name": "Lá nhánh"
          },
          {
            "point": [
              45,
              15
            ],
            "name": "Lá nhánh"
          }
        ],
        "expect": {
          "x": 45,
          "y": 15,
          "lines": 3,
          "penLength": 152.4341649
        }
      }
    ]
  },
  "pen": true
});
