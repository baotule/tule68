makeLesson("S392", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "go",
        -20,
        -90
      ],
      [
        "set",
        "Vùng",
        0
      ],
      [
        "set",
        "Gió",
        30
      ],
      [
        "set",
        "Buồm",
        -20
      ],
      [
        "set",
        "Sai lệch",
        0
      ],
      [
        "set",
        "Kết quả",
        "Chờ"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        80,
        -90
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
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Buồm",
            [
              "×",
              -1,
              [
                "var",
                "Buồm"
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
          "và",
          [
            "=",
            [
              "var",
              "Bận"
            ],
            0
          ],
          [
            "<",
            [
              "var",
              "Vùng"
            ],
            4
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Trôi"
          ],
          [
            "glide",
            0.3,
            [
              "+",
              [
                "pos"
              ],
              [
                "+",
                [
                  "var",
                  "Gió"
                ],
                [
                  "var",
                  "Buồm"
                ]
              ]
            ],
            [
              "+",
              [
                "height"
              ],
              45
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "var",
                "Gió"
              ],
              [
                "join",
                ":",
                [
                  "var",
                  "Buồm"
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "add",
            "Vùng",
            1
          ],
          [
            "set",
            "Gió",
            [
              "×",
              -1,
              [
                "var",
                "Gió"
              ]
            ]
          ],
          [
            "back",
            [
              "-",
              3,
              [
                "sky",
                "number"
              ]
            ]
          ],
          [
            "set",
            "Sai lệch",
            [
              "math",
              "abs",
              [
                "+",
                [
                  "pos"
                ],
                20
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Vùng"
              ],
              4
            ],
            [
              [
                "either",
                [
                  "<",
                  [
                    "var",
                    "Sai lệch"
                  ],
                  31
                ],
                [
                  [
                    "set",
                    "Kết quả",
                    "Đích"
                  ]
                ],
                [
                  [
                    "set",
                    "Kết quả",
                    "Lệch"
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Trôi"
      ],
      [
        "glide",
        0.3,
        [
          "+",
          [
            "pos"
          ],
          [
            "var",
            "Gió"
          ]
        ],
        [
          "+",
          [
            "height"
          ],
          45
        ]
      ]
    ]
  ],
  "vars": [
    "Vùng",
    "Gió",
    "Buồm",
    "Sai lệch",
    "Kết quả",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        5
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Gió",
        [
          "var",
          "Gió"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vùng": 4,
    "Gió": 30,
    "Buồm": 20,
    "Sai lệch": 0,
    "Kết quả": "Đích",
    "list": "30:-20,-30:20,30:-20,-30:20",
    "x": -20,
    "y": 90,
    "thirdX": 80,
    "thirdY": 90,
    "back": 1
  },
  "hint": "Gió mạnh:Thử gió 40 và buồm 30.",
  "positions": [
    [
      -20,
      -90
    ],
    [
      170,
      -125
    ],
    [
      80,
      -90
    ],
    [
      -20,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100
  ],
  "layers": [
    4,
    3,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bốn vùng, ngày gió +30, đêm gió −30. Bấm Cá đổi buồm −20/+20. Bấm Thuyền đi một vùng: thuyền dịch gió + buồm, phao chỉ trôi theo gió; cả hai tiến 45 bước. Nền đổi ngày/đêm và gió đảo. Dãy ghi gió:buồm mỗi vùng. Đủ 4 vùng, lệch khỏi x=−20 không quá 30 là tới đích.",
    "call": "Dấu buồm lưu cách vượt từng vùng gió",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Vùng": 4,
          "Gió": 30,
          "Buồm": 20,
          "Sai lệch": 0,
          "Kết quả": "Đích",
          "list": "30:-20,-30:20,30:-20,-30:20",
          "x": -20,
          "y": 90,
          "thirdX": 80,
          "thirdY": 90,
          "back": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Vùng": 4,
          "Sai lệch": 80,
          "Kết quả": "Lệch",
          "list": "30:-20,-30:-20,30:-20,-30:-20",
          "x": -100,
          "thirdX": 80,
          "back": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Vùng": 1,
          "Gió": -30,
          "Buồm": 20,
          "Sai lệch": 50,
          "list": "30:20",
          "x": 30,
          "y": -45,
          "thirdX": 110,
          "thirdY": -45,
          "back": 2
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      355,
      6,
      118,
      90
    ]
  },
  "varPositions": {
    "Vùng": [
      6,
      6
    ],
    "Gió": [
      135,
      6
    ],
    "Buồm": [
      6,
      34
    ],
    "Sai lệch": [
      135,
      34
    ],
    "Kết quả": [
      6,
      62
    ]
  },
  "printCompact": true
});
