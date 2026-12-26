makeLesson("S190", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            40,
            "Dãy"
          ]
        ]
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "send",
        "Vẽ"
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
      4,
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
        "nextCostume"
      ],
      [
        "replace",
        1,
        [
          "×",
          40,
          [
            "costume",
            "number"
          ]
        ],
        "Dãy"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "replace",
        2,
        [
          "×",
          40,
          [
            "costume",
            "number"
          ]
        ],
        "Dãy"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "replace",
        3,
        [
          "×",
          40,
          [
            "costume",
            "number"
          ]
        ],
        "Dãy"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -150,
        -55
      ],
      [
        "penColor",
        "#195f86"
      ],
      [
        "width",
        4
      ],
      [
        "down"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "set",
            "Cao",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "sety",
            [
              "+",
              -55,
              [
                "var",
                "Cao"
              ]
            ]
          ],
          [
            "dx",
            100
          ],
          [
            "add",
            "Tổng",
            [
              "var",
              "Cao"
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "sety",
        -55
      ],
      [
        "x",
        -150
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "i",
    "Cao",
    "Tổng"
  ],
  "lists": {
    "Dãy": [
      40,
      40,
      40
    ]
  },
  "hiddenVars": [
    "i",
    "Cao"
  ],
  "bugs": [
    {
      "path": [
        8,
        10,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Cao",
        [
          "item",
          1,
          "Dãy"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tổng": 240,
    "list": "80,120,40",
    "lines": 8,
    "penLength": 840,
    "thirdWear": 2,
    "fourthWear": 3
  },
  "hint": "Lô thứ tư:Đổi chiều ngang còn 75 bước và thêm lô D.",
  "positions": [
    [
      -150,
      -55
    ],
    [
      193,
      -125
    ],
    [
      -100,
      -125
    ],
    [
      0,
      -125
    ],
    [
      100,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    25,
    100,
    100,
    100
  ],
  "layers": [
    4,
    2,
    2,
    2,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm từng thẻ lô A/B/C để chọn cao 40,80,120, rồi Xe nhỏ vẽ lại. Bút đi dọc đường chân trời từ x=-150, mỗi lô rộng 100, đỉnh y=-55+Cao. Nối tiếp các đỉnh theo chiều cao mới và khép bằng đường đất chung.",
    "call": "Đường chân trời hiện đúng thứ tự lô",
    "alt": 4,
    "gestures": [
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
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tổng": 240,
          "list": "80,120,40",
          "lines": 8,
          "penLength": 840,
          "thirdWear": 2,
          "fourthWear": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tổng": 120,
          "list": "40,40,40",
          "penLength": 680
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tổng": 200,
          "list": "40,40,120",
          "penLength": 840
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
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tổng": 120,
          "list": "40,40,40",
          "penLength": 680
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      116,
      85
    ]
  },
  "varPositions": {
    "Tổng": [
      145,
      6
    ]
  },
  "printCompact": true,
  "pen": true
});
