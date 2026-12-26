makeLesson("S168", {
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
        "Cạnh",
        0
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "dir",
        90
      ],
      [
        "go",
        -60,
        40
      ],
      [
        "say",
        "Bấm cạnh"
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
            "Vẽ"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "down"
      ],
      [
        "repeat",
        4,
        [
          [
            "move",
            50
          ],
          [
            "turn",
            90
          ],
          [
            "add",
            "Cạnh",
            1
          ]
        ]
      ],
      [
        "send",
        "Khép"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        120,
        -40
      ]
    ],
    [
      1,
      [
        "receive",
        "Khép"
      ],
      [
        "say",
        "Khép ô"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -150,
        90
      ]
    ],
    [
      2,
      [
        "receive",
        "Khép"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Cạnh"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cạnh",
    "Số"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        2,
        1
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
    "x": -60,
    "y": 40,
    "startX": -60,
    "lines": 4,
    "Cạnh": 4,
    "Số": 4,
    "say": "Khép ô",
    "dir": 90
  },
  "hint": "Bỏ góc vuông:Đổi góc quay từ 90 thành 0.",
  "positions": [
    [
      -60,
      40
    ],
    [
      120,
      -40
    ],
    [
      -150,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36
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
    "guide": "Bấm Bút vẽ. Vẽ bốn cạnh dài 50, mỗi cạnh xong quay đúng một góc vuông. Bút khép ô tại chỗ xuất phát.",
    "call": "Bút khép ô tại chỗ bắt đầu",
    "alt": 4
  },
  "pen": true
});
