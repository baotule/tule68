makeLesson("S027", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Đổi",
        0
      ],
      [
        "set",
        "Bận",
        0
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
            "set",
            "Đổi",
            [
              "-",
              1,
              [
                "var",
                "Đổi"
              ]
            ]
          ],
          [
            "clear"
          ],
          [
            "send",
            "Đường"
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
        "Đường"
      ],
      [
        "up"
      ],
      [
        "go",
        -130,
        -95
      ],
      [
        "penColor",
        "#1f84a8"
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đổi"
          ],
          1
        ],
        [
          [
            "glide",
            0.6,
            130,
            -95
          ],
          [
            "glide",
            0.6,
            130,
            35
          ]
        ],
        [
          [
            "glide",
            0.6,
            -130,
            35
          ],
          [
            "glide",
            0.6,
            130,
            35
          ]
        ]
      ],
      [
        "up"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đường"
      ],
      [
        "up"
      ],
      [
        "go",
        -130,
        -30
      ],
      [
        "penColor",
        "#c37825"
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đổi"
          ],
          1
        ],
        [
          [
            "glide",
            0.6,
            -130,
            100
          ],
          [
            "glide",
            0.6,
            130,
            100
          ]
        ],
        [
          [
            "glide",
            0.6,
            130,
            -30
          ],
          [
            "glide",
            0.6,
            130,
            100
          ]
        ]
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Đổi",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        2,
        7,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        0.6,
        130,
        15
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đổi": 1,
    "x": 130,
    "y": 35,
    "other": 130,
    "otherY": 100,
    "penLength": 780
  },
  "hint": "Đổi lộ trình:Thử cùng đi 200 ngang và 100 dọc, vẫn bằng nhau.",
  "positions": [
    [
      -130,
      -95
    ],
    [
      -130,
      -30
    ],
    [
      208,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    22,
    50
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cờ để cả hai đi từ trái sang phải 260 bước, lên 130 bước, nhưng Thỏ đi ngang trước còn Rùa đi dọc trước. Bấm lần nữa đổi thứ tự. Hai nét màu có độ dài bằng nhau; về đích cùng vùng.",
    "call": "So hai đường có cùng độ dài",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Đổi": 1,
          "x": 130,
          "y": 35,
          "other": 130,
          "otherY": 100,
          "penLength": 780
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.35
          }
        ],
        "expect": {
          "Đổi": 1,
          "y": -95,
          "other": -130
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          },
          {
            "actor": 2
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Đổi": 0,
          "x": 130,
          "y": 35,
          "other": 130,
          "otherY": 100,
          "penLength": 780
        }
      }
    ]
  },
  "pen": true
});
