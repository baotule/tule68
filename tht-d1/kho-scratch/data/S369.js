makeLesson("S369", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -55,
        -120
      ],
      [
        "set",
        "Lượt",
        1
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        55,
        120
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
            "Lượt"
          ],
          1
        ],
        [
          [
            "dy",
            40
          ],
          [
            "set",
            "Lượt",
            2
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          2
        ],
        [
          [
            "dy",
            -40
          ],
          [
            "set",
            "Lượt",
            1
          ]
        ]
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
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lượt",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 1,
    "y": 0,
    "otherY": 0
  },
  "hint": "Bậc ngắn:Thử mỗi bước 30.",
  "positions": [
    [
      -55,
      -120
    ],
    [
      55,
      120
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100
  ],
  "layers": [
    4,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thỏ đứng dưới và Rùa đứng trên. Bấm mỗi bạn một lần để đi 40 bước về giữa; chỉ bạn đến lượt mới được đi. Sau 3 lượt mỗi bạn gặp nhau ở bậc giữa. Cờ xanh mở lại.",
    "call": "Hai bạn gặp nhau ở bậc giữa",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 1,
          "y": 0,
          "otherY": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Lượt": 2,
          "y": -80,
          "otherY": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 1,
          "y": -80,
          "otherY": 80
        }
      }
    ]
  }
});
