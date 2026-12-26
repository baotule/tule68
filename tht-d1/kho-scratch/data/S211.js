makeLesson("S211", {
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
        "go",
        -80,
        20
      ],
      [
        "say",
        "Chạm thẻ"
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
            "set",
            "Kế",
            [
              "+",
              4,
              1
            ]
          ],
          [
            "go",
            40,
            20
          ],
          [
            "send",
            "Đặt"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đặt"
      ],
      [
        "say",
        "Chỗ trống"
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
    "Kế"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "+",
        4,
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 40,
    "y": 20,
    "startX": -80,
    "Kế": 5,
    "Khóa": 1,
    "say": "Chỗ trống"
  },
  "hint": "Cộng thành 6:Đổi số cộng từ 1 thành 2.",
  "positions": [
    [
      -80,
      20
    ],
    [
      120,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36
  ],
  "layers": [
    2,
    1
  ],
  "round": {
    "mode": "click",
    "target": 0,
    "taps": 2,
    "guide": "Bấm Thẻ số. Cộng một vào 4 được số liền sau. Rô-bốt đặt thẻ đó vào chỗ trống bên phải.",
    "call": "Rô-bốt đặt thẻ vào đúng chỗ trống",
    "alt": 4
  }
});
