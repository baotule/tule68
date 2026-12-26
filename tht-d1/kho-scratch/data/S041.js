makeLesson("S041", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -100,
        -15
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        100,
        -15
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "go",
        -100,
        65
      ],
      [
        "set",
        "Giữ",
        1
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      3,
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
            "send",
            "Chuyền"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Chuyền"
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
            "glide",
            0.35,
            100,
            65
          ],
          [
            "send",
            "Đổi bên"
          ],
          [
            "glide",
            0.35,
            -100,
            65
          ],
          [
            "set",
            "Giữ",
            [
              "-",
              3,
              [
                "var",
                "Giữ"
              ]
            ]
          ],
          [
            "add",
            "Lượt",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Lượt"
              ],
              3
            ],
            [
              [
                "back",
                "Đêm"
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đổi bên"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Giữ"
          ],
          1
        ],
        [
          [
            "glide",
            0.2,
            -100,
            -85
          ],
          [
            "glide",
            0.35,
            100,
            -85
          ],
          [
            "glide",
            0.2,
            100,
            -15
          ]
        ],
        [
          [
            "wait",
            0.2
          ],
          [
            "glide",
            0.35,
            -100,
            -15
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đổi bên"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Giữ"
          ],
          2
        ],
        [
          [
            "glide",
            0.2,
            -100,
            -85
          ],
          [
            "glide",
            0.35,
            100,
            -85
          ],
          [
            "glide",
            0.2,
            100,
            -15
          ]
        ],
        [
          [
            "wait",
            0.2
          ],
          [
            "glide",
            0.35,
            -100,
            -15
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giữ",
    "Lượt",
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
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Giữ",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giữ": 2,
    "Lượt": 1,
    "x": 100,
    "other": -100,
    "thirdX": -100,
    "Bận": 0,
    "back": 1
  },
  "hint": "Bốn lượt:Thử đổi sân ở lượt 4.",
  "positions": [
    [
      -100,
      -15
    ],
    [
      100,
      -15
    ],
    [
      -100,
      65
    ],
    [
      0,
      -135
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    27,
    100,
    100
  ],
  "layers": [
    4,
    4,
    5,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bóng ở người bên trái. Bấm Chuyền: bóng chuyền sang người bên phải, người vừa chuyền chạy vòng phía sau; người nhận đổi sang trái cùng bóng. Chỉ chuyền tiếp khi hết lượt. Sau đúng ba lần đổi sân sang đêm; cờ xanh làm lại.",
    "call": "Đổi sân sau chuỗi chuyền không rơi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.9
          }
        ],
        "expect": {
          "Giữ": 2,
          "Lượt": 1,
          "x": 100,
          "other": -100,
          "thirdX": -100,
          "Bận": 0,
          "back": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.9
          },
          {
            "actor": 3
          },
          {
            "delay": 1.9
          }
        ],
        "expect": {
          "Giữ": 1,
          "Lượt": 2,
          "x": -100,
          "other": 100,
          "thirdX": -100,
          "back": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.9
          },
          {
            "actor": 3
          },
          {
            "delay": 1.9
          },
          {
            "actor": 3
          },
          {
            "delay": 1.9
          }
        ],
        "expect": {
          "Giữ": 2,
          "Lượt": 3,
          "x": 100,
          "other": -100,
          "thirdX": -100,
          "back": 2
        }
      }
    ]
  },
  "printCompact": true
});
