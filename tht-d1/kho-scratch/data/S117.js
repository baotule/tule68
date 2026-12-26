makeLesson("S117", {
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
        "Ngân",
        0
      ],
      [
        "say",
        "Nghe câu"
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
            "Câu"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Câu"
      ],
      [
        "note",
        60,
        0.25
      ],
      [
        "note",
        64,
        0.25
      ],
      [
        "set",
        "Ngân",
        1
      ],
      [
        "note",
        67,
        [
          "var",
          "Ngân"
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Ngân"
          ],
          0.5
        ],
        [
          [
            "send",
            "Nhắc"
          ]
        ],
        [
          [
            "say",
            "Ngắn"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Nhắc"
      ],
      [
        "note",
        67,
        1
      ],
      [
        "say",
        "Nốt ngân"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        90,
        30
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Ngân"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Ngân",
        0.25
      ]
    }
  ],
  "count": 1,
  "tests": {
    "notes": 4,
    "Ngân": 1,
    "Khóa": 1,
    "say": "Nốt ngân"
  },
  "hint": "Rút nốt ngân:Đổi Ngân từ 1 thành 0,25.",
  "positions": [
    [
      -40,
      20
    ],
    [
      90,
      30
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
    "guide": "Bấm Nốt nhạc. Nốt 60 và 64 ngân ngắn. Riêng nốt 67 cuối câu ngân một nhịp, rồi Cú nhắc lại nốt đó.",
    "call": "Cú nhắc lại nốt ngân",
    "alt": 4
  },
  "music": true
});
