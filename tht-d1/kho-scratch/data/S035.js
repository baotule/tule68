makeLesson("S035", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Lượt",
        1
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "TX",
        -140
      ],
      [
        "set",
        "RX",
        0
      ],
      [
        "set",
        "Báo",
        "Chưa chuyền"
      ],
      [
        "go",
        -140,
        -60
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        0,
        5
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -140,
        -20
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
            "if",
            [
              "<",
              [
                "pos"
              ],
              0
            ],
            [
              [
                "dx",
                35
              ],
              [
                "add",
                "Bước",
                1
              ],
              [
                "set",
                "TX",
                [
                  "pos"
                ]
              ],
              [
                "send",
                "Theo Thỏ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Theo Thỏ"
      ],
      [
        "go",
        [
          "var",
          "TX"
        ],
        -20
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
            "Lượt"
          ],
          1
        ],
        [
          [
            "either",
            [
              "<",
              [
                "math",
                "abs",
                [
                  "-",
                  [
                    "var",
                    "TX"
                  ],
                  [
                    "pos"
                  ]
                ]
              ],
              1
            ],
            [
              [
                "go",
                0,
                -60
              ],
              [
                "set",
                "Lượt",
                2
              ],
              [
                "set",
                "Báo",
                "Đã chuyền"
              ],
              [
                "send",
                "Theo Rùa"
              ],
              [
                "repeat",
                4,
                [
                  [
                    "dx",
                    35
                  ],
                  [
                    "set",
                    "RX",
                    [
                      "pos"
                    ]
                  ],
                  [
                    "send",
                    "Theo Rùa"
                  ],
                  [
                    "wait",
                    0.22
                  ]
                ]
              ],
              [
                "set",
                "Lượt",
                3
              ],
              [
                "set",
                "Báo",
                "Về đích"
              ],
              [
                "send",
                "Đích"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Chưa gặp"
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Đã qua lượt"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Theo Rùa"
      ],
      [
        "go",
        [
          "var",
          "RX"
        ],
        -20
      ]
    ],
    [
      2,
      [
        "receive",
        "Đích"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Về đích"
      ]
    ]
  ],
  "vars": [
    "Lượt",
    "Bước",
    "TX",
    "RX",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [
    "TX",
    "RX"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "TX"
            ],
            [
              "pos"
            ]
          ]
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 4,
    "Lượt": 3,
    "Báo": "Về đích",
    "x": 0,
    "other": 140,
    "fourthX": 140
  },
  "hint": "Đổi cự ly:Thử 5 bước 28 thay vì 4 bước 35.",
  "positions": [
    [
      -140,
      -60
    ],
    [
      0,
      5
    ],
    [
      145,
      100
    ],
    [
      -140,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    35,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thỏ mang cờ từ x=-140, mỗi lần bấm chạy 35 bước về x=0. Bấm Rùa để chuyền: chỉ khi Thỏ đã tới cùng cột x=0 thì Rùa nhận. Rùa hạ xuống y=-60 để hai tâm thật sự gặp, rồi chạy tới x=140, cờ theo Rùa. Bấm Rùa sớm phải bị từ chối; cờ xanh thử lại.",
    "call": "Cờ qua hai người tới đích",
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
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Bước": 4,
          "Lượt": 3,
          "Báo": "Về đích",
          "x": 0,
          "other": 140,
          "fourthX": 140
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
          }
        ],
        "expect": {
          "Bước": 1,
          "Lượt": 1,
          "Báo": "Chưa gặp",
          "x": -105,
          "other": 0,
          "fourthX": -105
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
          "Bước": 0,
          "Lượt": 1,
          "Báo": "Chưa gặp",
          "other": 0,
          "fourthX": -140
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
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 3,
          "other": 140,
          "Báo": "Đã qua lượt"
        }
      }
    ]
  },
  "printCompact": true
});
