makeLesson("S419", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giọt",
        3
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Trời",
        0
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
            "Trời"
          ],
          0
        ],
        [
          [
            "set",
            "Giọt",
            [
              "-",
              8,
              [
                "var",
                "Giọt"
              ]
            ]
          ]
        ]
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
            "Trời"
          ],
          0
        ],
        [
          [
            "set",
            "Trời",
            1
          ],
          [
            "repeat",
            [
              "var",
              "Giọt"
            ],
            [
              [
                "wait",
                0.5
              ],
              [
                "add",
                "Giờ",
                1
              ],
              [
                "add",
                "Giọt",
                -1
              ]
            ]
          ],
          [
            "send",
            "Khô"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "show"
      ]
    ],
    [
      2,
      [
        "receive",
        "Khô"
      ],
      [
        "hide"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "receive",
        "Khô"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        [
          "join",
          "Khô ",
          [
            "var",
            "Giờ"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giọt",
    "Giờ",
    "Trời"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        1,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Giọt",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giọt": 0,
    "Giờ": 3,
    "otherWear": 2,
    "say": "Khô 3"
  },
  "hint": "Quên bay hơi:Đổi -1 thành 0.",
  "positions": [
    [
      -65,
      80
    ],
    [
      115,
      -45
    ],
    [
      0,
      -35
    ]
  ],
  "upright": true,
  "sizes": [
    40,
    36,
    36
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
    "guide": "Bấm Giọt nước trước khi phơi để đổi 3/5 giọt. Bấm Mặt Trời: mỗi nửa giây mô phỏng một giờ, mất đúng một giọt. Bộ đếm giọt giảm dần; giọt ẩn và lá đổi dáng khi hết giọt. Cờ xanh làm lại.",
    "call": "Đọc giờ lá khô hẳn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Giọt": 0,
          "Giờ": 3,
          "otherWear": 2,
          "say": "Khô 3"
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
          },
          {
            "delay": 3.3
          }
        ],
        "expect": {
          "Giọt": 0,
          "Giờ": 5,
          "otherWear": 2,
          "say": "Khô 5"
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
          "Giọt": 5,
          "Giờ": 0,
          "Trời": 0,
          "otherWear": 1
        }
      }
    ]
  }
});
