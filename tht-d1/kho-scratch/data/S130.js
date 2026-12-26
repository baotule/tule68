makeLesson("S130", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Ếch bật",
        0
      ],
      [
        "set",
        "Cá bật",
        0
      ],
      [
        "set",
        "Lượt sáng",
        0
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Ếch bật",
        [
          "-",
          1,
          [
            "var",
            "Ếch bật"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Cá bật",
        [
          "-",
          1,
          [
            "var",
            "Cá bật"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Vòng"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Vòng"
      ],
      [
        "set",
        "Lượt sáng",
        0
      ],
      [
        "repeat",
        2,
        [
          [
            "send",
            "Nháy"
          ],
          [
            "wait",
            0.2
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Nháy"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Ếch bật"
          ],
          1
        ],
        [
          [
            "effect",
            "brightness",
            35
          ],
          [
            "add",
            "Lượt sáng",
            1
          ],
          [
            "wait",
            0.3
          ],
          [
            "effect",
            "brightness",
            0
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Nháy"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Cá bật"
          ],
          1
        ],
        [
          [
            "effect",
            "brightness",
            35
          ],
          [
            "add",
            "Lượt sáng",
            1
          ],
          [
            "wait",
            0.3
          ],
          [
            "effect",
            "brightness",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ếch bật",
    "Cá bật",
    "Lượt sáng",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        7,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Ếch bật"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ếch bật": 1,
    "Cá bật": 0,
    "Lượt sáng": 2,
    "thirdWear": 2,
    "fourthWear": 1,
    "Bận": 0
  },
  "hint": "Vòng dài:Thử ba lượt tín hiệu và dự đoán tổng.",
  "positions": [
    [
      -110,
      45
    ],
    [
      110,
      45
    ],
    [
      -110,
      -75
    ],
    [
      110,
      -75
    ],
    [
      0,
      -130
    ]
  ],
  "upright": true,
  "sizes": [
    31,
    31,
    75,
    75,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Lá Ếch hoặc Lá Cá đổi sáng/tắt. Bấm nút Vòng, chạy hai lượt tín hiệu nhìn thấy (không phát âm). Chỉ bạn có lá bật nháy sáng theo mỗi lượt; Lượt sáng đếm tổng số lần hai bạn phát tín hiệu. Bấm lại khi hết vòng để thử tổ hợp khác.",
    "call": "Vòng sáng chỉ gồm lá được bật",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Ếch bật": 1,
          "Cá bật": 0,
          "Lượt sáng": 2,
          "thirdWear": 2,
          "fourthWear": 1,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Lượt sáng": 4,
          "thirdWear": 2,
          "fourthWear": 2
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
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Lượt sáng": 2,
          "thirdWear": 1,
          "fourthWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Lượt sáng": 0
        }
      }
    ]
  },
  "printCompact": true
});
