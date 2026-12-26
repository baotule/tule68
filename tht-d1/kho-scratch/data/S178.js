makeLesson("S178", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Cạnh",
        4
      ],
      [
        "set",
        "Dài",
        10
      ],
      [
        "set",
        "Đã vẽ",
        0
      ],
      [
        "up"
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
        "set",
        "Cạnh",
        [
          "+",
          4,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Cạnh"
              ],
              2
            ],
            6
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Xoáy"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xoáy"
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
        0
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "Dài",
        10
      ],
      [
        "set",
        "Đã vẽ",
        0
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "repeat",
        [
          "var",
          "Cạnh"
        ],
        [
          [
            "move",
            [
              "var",
              "Dài"
            ]
          ],
          [
            "turn",
            90
          ],
          [
            "add",
            "Dài",
            10
          ],
          [
            "add",
            "Đã vẽ",
            1
          ]
        ]
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Cạnh",
    "Dài",
    "Đã vẽ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        10,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Dài",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cạnh": 4,
    "Đã vẽ": 4,
    "Dài": 50,
    "lines": 4,
    "penLength": 100,
    "x": -20,
    "y": 20
  },
  "hint": "Góc mới:Thử quay 60° để so hình xoáy.",
  "positions": [
    [
      0,
      0
    ],
    [
      -168,
      -105
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    28,
    25
  ],
  "layers": [
    1,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Ong chọn 4, 6 hoặc 8 đoạn. Bấm nhụy Hoa tại tâm (0,0): Bút bắt đầu đúng nhụy, đi 10 bước, quay 90°, tăng độ dài thêm 10 ở mỗi đoạn. Cờ xanh xóa đường xoáy.",
    "call": "Đường xoáy tỏa ra ngoài hoa",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Cạnh": 4,
          "Đã vẽ": 4,
          "Dài": 50,
          "lines": 4,
          "penLength": 100,
          "x": -20,
          "y": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Cạnh": 6,
          "Đã vẽ": 6,
          "Dài": 70,
          "lines": 6,
          "penLength": 210,
          "x": 30,
          "y": -40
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
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Cạnh": 8,
          "Đã vẽ": 8,
          "Dài": 90,
          "lines": 8,
          "penLength": 360,
          "x": -40,
          "y": 40
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
