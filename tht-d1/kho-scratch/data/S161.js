makeLesson("S161", {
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
            "down"
          ],
          [
            "go",
            0,
            20
          ],
          [
            "go",
            0,
            60
          ],
          [
            "say",
            "Phía trên"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "say",
        "Chạm mốc"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        20
      ]
    ]
  ],
  "vars": [
    "Khóa"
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
        3
      ],
      "kind": "variable",
      "wrong": [
        "go",
        0,
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 0,
    "y": 60,
    "startX": -80,
    "Khóa": 1,
    "say": "Phía trên"
  },
  "hint": "Gấp xuống:Đổi điểm cuối từ y 60 thành y 20.",
  "positions": [
    [
      -80,
      20
    ],
    [
      40,
      -30
    ],
    [
      0,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    140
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
    "guide": "Bấm Bút vẽ. Kẻ ngang từ tay trái tới mốc vàng, rồi gấp thẳng lên. Nét dừng phía trên tay bạn.",
    "call": "Nét gấp kết thúc phía trên tay bạn",
    "alt": 4
  },
  "pen": true
});
