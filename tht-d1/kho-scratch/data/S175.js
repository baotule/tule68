makeLesson("S175", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Góc",
        20
      ],
      [
        "set",
        "Xoay",
        0
      ],
      [
        "set",
        "Nét",
        1
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        10
      ],
      [
        "dir",
        90
      ],
      [
        "down"
      ],
      [
        "move",
        50
      ],
      [
        "up"
      ],
      [
        "move",
        -50
      ],
      [
        "go",
        -65,
        -80
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Góc",
        [
          "-",
          30,
          [
            "var",
            "Góc"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Mở"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mở"
      ],
      [
        "go",
        0,
        10
      ],
      [
        "turn",
        [
          "var",
          "Góc"
        ]
      ],
      [
        "add",
        "Xoay",
        [
          "var",
          "Góc"
        ]
      ],
      [
        "down"
      ],
      [
        "move",
        50
      ],
      [
        "up"
      ],
      [
        "move",
        -50
      ],
      [
        "add",
        "Nét",
        1
      ],
      [
        "go",
        -65,
        -80
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Xoay"
          ],
          30
        ],
        [
          [
            "say",
            "Mở cánh"
          ]
        ],
        [
          [
            "say",
            "Khép mép"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Góc",
    "Xoay",
    "Nét"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        3
      ],
      "kind": "variable",
      "wrong": [
        "turn",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Góc": 20,
    "Xoay": 40,
    "Nét": 3,
    "x": -65,
    "y": -80,
    "lines": 3,
    "dir": 130,
    "say": "Mở cánh"
  },
  "hint": "Bỏ góc xoay:Đổi khối xoay thành 0.",
  "positions": [
    [
      0,
      10
    ],
    [
      120,
      40
    ],
    [
      0,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    60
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
    "guide": "Bấm Mốc vàng để đổi góc 10 hoặc 20. Mỗi lần bấm Bướm, bút xoay đúng một góc rồi in thêm một mép cánh, không tự xoay hết ba lần. Cờ xanh xóa hình và vẽ mép ban đầu.",
    "call": "Hình cho thấy độ mở của cánh",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Góc": 20,
          "Xoay": 40,
          "Nét": 3,
          "x": -65,
          "y": -80,
          "lines": 3,
          "dir": 130,
          "say": "Mở cánh"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Góc": 10,
          "Xoay": 20,
          "Nét": 3,
          "x": -65,
          "y": -80,
          "lines": 3,
          "dir": 110,
          "say": "Khép mép"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Góc": 20,
          "Xoay": 20,
          "Nét": 2,
          "x": -65,
          "y": -80,
          "lines": 2,
          "dir": 110,
          "say": "Khép mép"
        }
      }
    ]
  },
  "pen": true
});
