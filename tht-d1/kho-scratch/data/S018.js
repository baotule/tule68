makeLesson("S018", {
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
        "Cuối",
        0
      ],
      [
        "go",
        -30,
        0
      ],
      [
        "say",
        "Tan học"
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
            "Tỏa"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Tỏa"
      ],
      [
        "go",
        -200,
        10
      ],
      [
        "send",
        "Bạn"
      ]
    ],
    [
      1,
      [
        "receive",
        "Bạn"
      ],
      [
        "go",
        200,
        10
      ],
      [
        "set",
        "Cuối",
        1
      ],
      [
        "send",
        "Khép"
      ]
    ],
    [
      2,
      [
        "receive",
        "Khép"
      ],
      [
        "go",
        0,
        90
      ],
      [
        "say",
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
        30,
        0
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
        40
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cuối"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "go",
        30,
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Cuối": 1,
    "say": "Khép",
    "x": -200,
    "y": 10,
    "startX": -30,
    "other": 200,
    "otherY": 10
  },
  "hint": "Bạn thứ hai chưa ra:Đổi x 200 thành 30.",
  "positions": [
    [
      -30,
      0
    ],
    [
      30,
      0
    ],
    [
      0,
      40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Trường học (cổng) để hai bạn lần lượt đi ra hai mép trái và phải. Chỉ khi bạn đi sau đã ra mép, cổng mới khép. Bấm một bạn thay vì cổng thì chưa tan học.",
    "call": "Cổng khép khi bạn cuối ra",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khóa": 1,
          "Cuối": 1,
          "say": "Khép",
          "x": -200,
          "y": 10,
          "startX": -30,
          "other": 200,
          "otherY": 10
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khóa": 1,
          "Cuối": 1,
          "say": "Khép",
          "x": -200,
          "y": 10,
          "startX": -30,
          "other": 200,
          "otherY": 10
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Cuối": 0,
          "say": "Tan học",
          "x": -30,
          "y": 0,
          "startX": -30,
          "other": 30,
          "otherY": 0
        }
      }
    ]
  }
});
