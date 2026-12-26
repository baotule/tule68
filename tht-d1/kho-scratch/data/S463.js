makeLesson("S463", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Kệ",
        1
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Kệ",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Kệ"
            ],
            3
          ],
          1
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
        -80,
        -65
      ],
      [
        "say",
        "Bút"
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
            "letter",
            1,
            "Bút"
          ],
          [
            "letter",
            [
              "var",
              "Kệ"
            ],
            "ABC"
          ]
        ],
        [
          [
            "x",
            100
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Kệ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "letter",
          1,
          "Bút"
        ],
        [
          "letter",
          1,
          "ABC"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Kệ": 2,
    "thirdX": 100
  },
  "hint": "Cuốn Cá:Đổi tựa sách và kiểm kệ C.",
  "positions": [
    [
      -140,
      75
    ],
    [
      145,
      85
    ],
    [
      -80,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    34,
    32,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cuốn Bút cần về kệ B. Bấm Cú đổi kệ 1=A, 2=B, 3=C. Bấm Sách để kiểm chữ đầu tựa sách. Chỉ kệ phù hợp, cuốn sách mới chuyển sang bên phải.",
    "call": "Sách về dãy chữ cái phù hợp",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Kệ": 2,
          "thirdX": 100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Kệ": 1,
          "thirdX": -80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Kệ": 3,
          "thirdX": -80
        }
      }
    ]
  }
});
