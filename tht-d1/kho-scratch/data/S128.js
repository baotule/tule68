makeLesson("S128", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -160,
        55
      ],
      [
        "set",
        "Trước",
        0
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -160,
        -60
      ],
      [
        "set",
        "Sau",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Đi"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Đi"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -160,
        55
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "add",
            "Trước",
            1
          ],
          [
            "dx",
            [
              "item",
              [
                "var",
                "Trước"
              ],
              "Khoảng"
            ]
          ],
          [
            "wait",
            1.2
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -160,
        -60
      ],
      [
        "set",
        "Sau",
        0
      ],
      [
        "wait",
        1.2
      ],
      [
        "repeat",
        3,
        [
          [
            "add",
            "Sau",
            1
          ],
          [
            "dx",
            [
              "item",
              [
                "var",
                "Sau"
              ],
              "Khoảng"
            ]
          ],
          [
            "wait",
            1.2
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trước",
    "Sau"
  ],
  "lists": {
    "Khoảng": [
      40,
      80,
      40
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        4
      ],
      "kind": "variable",
      "wrong": [
        "wait",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trước": 1,
    "Sau": 0,
    "x": -120,
    "other": -160
  },
  "hint": "Dãy khác:Thay 40,80,40 bằng 50,60,50.",
  "positions": [
    [
      -160,
      55
    ],
    [
      -160,
      -60
    ],
    [
      160,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ dẫn đầu (hoặc Trống). Hàng trên đi theo ba khoảng 40, 80, 40; mỗi ô chờ 1,2 giây. Nốt nhạc hàng sau bắt đầu muộn đúng một ô, dùng cùng danh sách khoảng. Xem hai biến Trước và Sau. Không cần loa.",
    "call": "Hai hàng về đích cách nhau một ô",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.25
          }
        ],
        "expect": {
          "Trước": 1,
          "Sau": 0,
          "x": -120,
          "other": -160
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.45
          }
        ],
        "expect": {
          "Trước": 2,
          "Sau": 1,
          "x": -40,
          "other": -120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 4.8
          }
        ],
        "expect": {
          "Trước": 3,
          "Sau": 3,
          "x": 0,
          "other": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Trước": 0,
          "Sau": 0,
          "x": -160,
          "other": -160
        }
      }
    ]
  },
  "printCompact": true
});
