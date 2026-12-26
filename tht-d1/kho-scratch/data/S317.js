makeLesson("S317", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Lượt",
        3
      ],
      [
        "go",
        -150,
        -65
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
          ">",
          [
            "var",
            "Lượt"
          ],
          0
        ],
        [
          [
            "send",
            "Cứu"
          ]
        ]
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
          ">",
          [
            "var",
            "Lượt"
          ],
          0
        ],
        [
          [
            "add",
            "Lượt",
            -1
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Cứu"
      ],
      [
        "glide",
        0.5,
        145,
        -65
      ]
    ]
  ],
  "vars": [
    "Lượt"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Lượt",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 2,
    "x": -150
  },
  "hint": "Hai lần sai:Thử bấm hai phao xanh rồi phao đỏ.",
  "positions": [
    [
      -150,
      -65
    ],
    [
      145,
      -65
    ],
    [
      -75,
      65
    ],
    [
      75,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    28,
    90,
    90
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm phao đỏ để Cá sang thuyền. Phao xanh làm mất một lượt; 3 lượt sai thì không cứu được Cá. Cờ xanh bắt đầu lại.",
    "call": "Phao đúng kéo Cá về thuyền",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Lượt": 2,
          "x": -150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Lượt": 3,
          "x": 145
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Lượt": 0,
          "x": -150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Lượt": 2,
          "x": 145
        }
      }
    ]
  }
});
