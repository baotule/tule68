makeLesson("S232", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Mở vòi 2",
        0
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Mở vòi 2",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Mở vòi 2"
            ],
            2
          ],
          6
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
        "Đầy"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "Sau mở",
        0
      ],
      [
        "set",
        "Phút đầy",
        0
      ],
      [
        "set",
        "Vòi 1",
        0
      ],
      [
        "set",
        "Vòi 2",
        0
      ]
    ],
    [
      2,
      [
        "receive",
        "Đầy"
      ],
      [
        "set",
        "Sau mở",
        [
          "/",
          [
            "-",
            20,
            [
              "×",
              3,
              [
                "var",
                "Mở vòi 2"
              ]
            ]
          ],
          5
        ]
      ],
      [
        "set",
        "Phút đầy",
        [
          "+",
          [
            "var",
            "Mở vòi 2"
          ],
          [
            "var",
            "Sau mở"
          ]
        ]
      ],
      [
        "set",
        "Vòi 1",
        [
          "×",
          3,
          [
            "var",
            "Phút đầy"
          ]
        ]
      ],
      [
        "set",
        "Vòi 2",
        [
          "×",
          2,
          [
            "var",
            "Sau mở"
          ]
        ]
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
        -75
      ],
      [
        "width",
        22
      ],
      [
        "penColor",
        "#40859e"
      ],
      [
        "down"
      ],
      [
        "dy",
        [
          "×",
          6,
          [
            "var",
            "Vòi 1"
          ]
        ]
      ],
      [
        "penColor",
        "#8bd7e9"
      ],
      [
        "dy",
        [
          "×",
          6,
          [
            "var",
            "Vòi 2"
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        0
      ]
    ]
  ],
  "vars": [
    "Mở vòi 2",
    "Sau mở",
    "Phút đầy",
    "Vòi 1",
    "Vòi 2"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        5
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Vòi 2",
        [
          "×",
          2,
          [
            "var",
            "Phút đầy"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mở vòi 2": 2,
    "Sau mở": 2.8,
    "Phút đầy": 4.8,
    "Vòi 1": 14.4,
    "Vòi 2": 5.6,
    "lines": 2,
    "penLength": 120
  },
  "hint": "Bình khác:Thử 30 lít với cùng lưu lượng.",
  "positions": [
    [
      -165,
      -120
    ],
    [
      165,
      -120
    ],
    [
      0,
      0
    ],
    [
      -145,
      55
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    24,
    100,
    100
  ],
  "layers": [
    3,
    3,
    2,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bình chứa 20 lít. Vòi 1 chảy 3 lít/phút từ đầu; vòi 2 chảy 2 lít/phút sau 0, 2 hoặc 4 phút (bấm Giọt). Bấm Cá tính lúc đầy, phần của từng vòi. Bình hiển thị hai đoạn nước nối tiếp: xanh đậm lượng vòi 1, xanh nhạt lượng vòi 2; tổng đúng 20 lít.",
    "call": "Báo phút đầy và phần của từng vòi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mở vòi 2": 2,
          "Sau mở": 2.8,
          "Phút đầy": 4.8,
          "Vòi 1": 14.4,
          "Vòi 2": 5.6,
          "lines": 2,
          "penLength": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mở vòi 2": 0,
          "Sau mở": 4,
          "Phút đầy": 4,
          "Vòi 1": 12,
          "Vòi 2": 8,
          "lines": 2,
          "penLength": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mở vòi 2": 4,
          "Sau mở": 1.6,
          "Phút đầy": 5.6,
          "Vòi 1": 16.8,
          "Vòi 2": 3.2,
          "penLength": 120
        }
      }
    ]
  },
  "varPositions": {
    "Mở vòi 2": [
      6,
      6
    ],
    "Sau mở": [
      6,
      34
    ],
    "Phút đầy": [
      6,
      62
    ],
    "Vòi 1": [
      330,
      6
    ],
    "Vòi 2": [
      330,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
