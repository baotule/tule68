makeLesson("S361", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Bậc",
        0
      ],
      [
        "say",
        "Bước đi"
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
            "Khóa"
          ],
          0
        ],
        [
          [
            "set",
            "Khóa",
            1
          ],
          [
            "send",
            "Bước"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Bước"
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "Bậc",
            1
          ]
        ]
      ],
      [
        "say",
        "Hết giờ"
      ]
    ],
    [
      1,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Bậc"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        2,
        [
          [
            "add",
            "Bậc",
            1
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bậc": 4,
    "Khóa": 1,
    "say": "Hết giờ",
    "x": -60,
    "startX": -60
  },
  "hint": "Quỹ còn hai:Đổi số bước từ 4 thành 2.",
  "positions": [
    [
      -60,
      -20
    ],
    [
      120,
      70
    ],
    [
      80,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    32
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "click",
    "target": 0,
    "taps": 2,
    "guide": "Bấm Thỏ. Quỹ có bốn giây và mỗi bước tiêu một giây. Bậc cao nhất là số bước đi hết quỹ.",
    "call": "Hiện bậc cao nhất trước khi hết giờ",
    "alt": 4
  }
});
