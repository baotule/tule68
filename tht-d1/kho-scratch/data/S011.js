makeLesson("S011", {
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
        -40,
        -79
      ],
      [
        "say",
        "Sân đã sẵn"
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
            "dx",
            50
          ],
          [
            "send",
            "Xong"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xong"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Giơ cờ"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        70,
        -92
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
        1
      ],
      "kind": "variable",
      "wrong": [
        "dx",
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 10,
    "startX": -40,
    "Khóa": 1,
    "say": "Giơ cờ"
  },
  "hint": "Đo nửa lá cờ:Rút 50 còn 25 rồi chạy lại.",
  "positions": [
    [
      -40,
      -79
    ],
    [
      -150,
      -79
    ],
    [
      70,
      -92
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    80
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
    "guide": "Bấm Thỏ một lần. Thỏ đi ngang đúng 50, bằng chiều dài lá cờ, rồi báo Rùa.",
    "call": "Rùa giơ cờ ở cuối bước",
    "alt": 4
  }
});
