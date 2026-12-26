makeLesson("S026", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Rẽ",
        1
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "up"
      ],
      [
        "clear"
      ],
      [
        "go",
        0,
        -120
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Rẽ",
            [
              "×",
              -1,
              [
                "var",
                "Rẽ"
              ]
            ]
          ],
          [
            "send",
            "Cổng"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        120,
        80
      ]
    ],
    [
      2,
      [
        "receive",
        "Cổng"
      ],
      [
        "x",
        [
          "×",
          120,
          [
            "var",
            "Rẽ"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "width",
            3
          ],
          [
            "down"
          ],
          [
            "dir",
            0
          ],
          [
            "glide",
            0.5,
            0,
            0
          ],
          [
            "dir",
            [
              "×",
              90,
              [
                "var",
                "Rẽ"
              ]
            ]
          ],
          [
            "glide",
            0.5,
            [
              "×",
              120,
              [
                "var",
                "Rẽ"
              ]
            ],
            0
          ],
          [
            "dir",
            0
          ],
          [
            "glide",
            0.5,
            [
              "×",
              120,
              [
                "var",
                "Rẽ"
              ]
            ],
            80
          ],
          [
            "up"
          ],
          [
            "set",
            "Đến",
            [
              "var",
              "Rẽ"
            ]
          ],
          [
            "send",
            "Đỗ"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đỗ"
      ],
      [
        "say",
        [
          "join",
          "Đã đỗ lối ",
          [
            "var",
            "Đến"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Rẽ",
    "Đến",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        8
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        0.5,
        [
          "×",
          120,
          [
            "var",
            "Rẽ"
          ]
        ],
        40
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Rẽ": 1,
    "Đến": 1,
    "x": 120,
    "y": 80,
    "thirdX": 120
  },
  "hint": "Thêm đoạn đường:Đổi độ cao cổng lên 100 và cập nhật điểm dừng.",
  "positions": [
    [
      0,
      -120
    ],
    [
      -155,
      35
    ],
    [
      120,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    30,
    70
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
    "guide": "Xe tới tâm giao lộ (0,0) trước khi rẽ. Bấm Rô-bốt đổi lối trái/phải, trường đổi vị trí cổng. Bấm Xe chạy theo lối đã chọn, rẽ ngang rồi tiến lên. Cờ xanh thử lại.",
    "call": "Xe đỗ ở cổng theo lối đã chọn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Rẽ": 1,
          "Đến": 1,
          "x": 120,
          "y": 80,
          "thirdX": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Rẽ": -1,
          "Đến": -1,
          "x": -120,
          "y": 80,
          "thirdX": -120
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
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Rẽ": 1,
          "Đến": 1,
          "x": 120,
          "y": 80
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
