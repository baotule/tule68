makeLesson("S016", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cao",
        0
      ],
      [
        "go",
        -50,
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Cao",
        [
          "-",
          -60,
          [
            "var",
            "Cao"
          ]
        ]
      ],
      [
        "go",
        -50,
        [
          "var",
          "Cao"
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -170,
        -100
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Cao"
          ],
          -30
        ],
        [
          [
            "go",
            -50,
            [
              "+",
              [
                "var",
                "Cao"
              ],
              16
            ]
          ]
        ],
        [
          [
            "go",
            100,
            -14
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cao"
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
        ">",
        [
          "var",
          "Cao"
        ],
        -30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cao": 0,
    "x": 100,
    "y": -14
  },
  "hint": "Bờ khác:Đổi y Lá nhỏ thành -20 và sửa điều kiện.",
  "positions": [
    [
      -170,
      -100
    ],
    [
      -150,
      100
    ],
    [
      -50,
      0
    ],
    [
      100,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    22,
    90,
    90
  ],
  "layers": [
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Lá nhỏ ở y=-30; bấm Lá sen để đổi độ cao giữa 0 và -60. Bấm Ếch ở bờ: nó chọn lá thấp hơn để nhảy lên, tâm ếch cao hơn mặt lá 16 bước. Cờ xanh đặt lại cả hai.",
    "call": "Ếch đứng trên lá thấp hơn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Cao": 0,
          "x": 100,
          "y": -14
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Cao": -60,
          "x": -50,
          "y": -44,
          "thirdY": -60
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
            "actor": 0
          }
        ],
        "expect": {
          "Cao": 0,
          "x": 100,
          "y": -14
        }
      }
    ]
  }
});
