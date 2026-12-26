makeLesson("S216", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Nước",
        0
      ],
      [
        "set",
        "Thiếu",
        6
      ],
      [
        "go",
        0,
        -60
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Nước",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Nước"
            ],
            2
          ],
          8
        ]
      ],
      [
        "set",
        "Thiếu",
        [
          "-",
          6,
          [
            "var",
            "Nước"
          ]
        ]
      ],
      [
        "sety",
        [
          "+",
          -60,
          [
            "×",
            20,
            [
              "var",
              "Nước"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nước",
    "Thiếu"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Thiếu",
        [
          "var",
          "Nước"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nước": 6,
    "Thiếu": 0,
    "thirdY": 60
  },
  "hint": "Bình khác:Thử sức chứa 8 và bước 2.",
  "positions": [
    [
      -145,
      -70
    ],
    [
      145,
      -70
    ],
    [
      0,
      -60
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    28,
    100,
    100
  ],
  "layers": [
    3,
    4,
    5,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bình chứa 6 đơn vị. Bấm vạch nước để chọn mực 0,2,4,6. Vạch đi lên từng mức thật, Thiếu là 6 trừ lượng đang có. Khi Thiếu=0 bình đầy; bấm tiếp chọn lại 0.",
    "call": "Vạch mực và lượng cần rót hiện đúng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nước": 6,
          "Thiếu": 0,
          "thirdY": 60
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
          "Nước": 2,
          "Thiếu": 4,
          "thirdY": -20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nước": 4,
          "Thiếu": 2,
          "thirdY": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nước": 0,
          "Thiếu": 6,
          "thirdY": -60
        }
      }
    ]
  }
});
