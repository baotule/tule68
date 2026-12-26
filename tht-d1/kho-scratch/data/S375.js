makeLesson("S375", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Tuyến",
        1
      ],
      [
        "set",
        "Trạm",
        0
      ],
      [
        "set",
        "Nối",
        0
      ],
      [
        "go",
        -175,
        0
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
            "ofX",
            "x position",
            "Xe nhỏ"
          ],
          -175
        ],
        [
          [
            "set",
            "Tuyến",
            [
              "-",
              3,
              [
                "var",
                "Tuyến"
              ]
            ]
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
        "either",
        [
          "=",
          [
            "var",
            "Trạm"
          ],
          0
        ],
        [
          [
            "glide",
            0.5,
            0,
            0
          ],
          [
            "set",
            "Trạm",
            1
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Trạm"
              ],
              1
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Nối"
                  ],
                  1
                ],
                [
                  [
                    "glide",
                    0.5,
                    175,
                    0
                  ],
                  [
                    "set",
                    "Trạm",
                    2
                  ]
                ]
              ]
            ]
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
          "và",
          [
            "=",
            [
              "var",
              "Trạm"
            ],
            1
          ],
          [
            "=",
            [
              "var",
              "Tuyến"
            ],
            2
          ]
        ],
        [
          [
            "set",
            "Nối",
            1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tuyến",
    "Trạm",
    "Nối"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "=",
        [
          "var",
          "Tuyến"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tuyến": 2,
    "Trạm": 2,
    "Nối": 1,
    "other": 175
  },
  "hint": "Thêm tuyến:Cho tuyến 3 cần một thẻ chuyển khác.",
  "positions": [
    [
      -170,
      -120
    ],
    [
      -175,
      0
    ],
    [
      0,
      55
    ],
    [
      150,
      -110
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    20,
    75,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ chọn tuyến 1 hoặc 2. Bấm Xe, xe chạy tới bến chung. Bấm Vé chuyển chỉ ở bến và chỉ tuyến 2 mới được nối. Xe rời bến đến cuối khi đã nối; nếu chưa nối thì xe vẫn ở bến.",
    "call": "Vé lưu các lần nối tuyến hợp lệ",
    "alt": 4,
    "gestures": [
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
            "delay": 0.8
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Tuyến": 2,
          "Trạm": 2,
          "Nối": 1,
          "other": 175
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.8
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tuyến": 1,
          "Trạm": 1,
          "Nối": 0,
          "other": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 0.8
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tuyến": 2,
          "Trạm": 1,
          "Nối": 0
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
            "delay": 0.8
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Trạm": 1,
          "Nối": 1,
          "other": 0
        }
      }
    ]
  }
});
