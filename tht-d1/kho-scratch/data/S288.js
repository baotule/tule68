makeLesson("S288", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Gió",
        35
      ],
      [
        "set",
        "Nhịp",
        10
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Đảo",
        0
      ],
      [
        "set",
        "Ngược",
        0
      ],
      [
        "set",
        "Dòng",
        35
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -80,
        -60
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
            "Gió",
            [
              "×",
              -1,
              [
                "var",
                "Gió"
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
            "Nhịp",
            [
              "-",
              16,
              [
                "var",
                "Nhịp"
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
            "Đi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -80,
        -60
      ],
      [
        "set",
        "Dòng",
        [
          "var",
          "Gió"
        ]
      ],
      [
        "set",
        "Bên",
        -1
      ],
      [
        "set",
        "Đảo",
        0
      ],
      [
        "set",
        "Ngược",
        0
      ],
      [
        "set",
        "N",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        [
          "var",
          "Nhịp"
        ],
        [
          [
            "set",
            "N",
            [
              "+",
              25,
              [
                "var",
                "Dòng"
              ]
            ]
          ],
          [
            "dx",
            [
              "var",
              "N"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "N"
              ],
              0
            ],
            [
              [
                "add",
                "Ngược",
                1
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "×",
                [
                  "pos"
                ],
                [
                  "var",
                  "Bên"
                ]
              ],
              0
            ],
            [
              [
                "set",
                "Bên",
                [
                  "×",
                  -1,
                  [
                    "var",
                    "Bên"
                  ]
                ]
              ],
              [
                "set",
                "Dòng",
                [
                  "×",
                  -1,
                  [
                    "var",
                    "Dòng"
                  ]
                ]
              ],
              [
                "add",
                "Đảo",
                1
              ]
            ]
          ],
          [
            "push",
            [
              "pos"
            ],
            "Dãy"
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
    ]
  ],
  "vars": [
    "Gió",
    "Dòng",
    "Nhịp",
    "Đảo",
    "Ngược",
    "Bên",
    "Bận",
    "N"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bên",
    "Bận",
    "N"
  ],
  "bugs": [
    {
      "path": [
        4,
        9,
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          ">",
          [
            "×",
            [
              "pos"
            ],
            [
              "var",
              "Bên"
            ]
          ],
          0
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gió": 35,
    "Nhịp": 10,
    "Dòng": -35,
    "Đảo": 3,
    "Ngược": 7,
    "x": 30,
    "list": "-20,40,30,20,10,0,-10,50,40,30"
  },
  "hint": "Dòng mạnh:Thử độ lớn của gió 40 và đo lượt lùi.",
  "positions": [
    [
      -80,
      -60
    ],
    [
      -170,
      -125
    ],
    [
      0,
      30
    ],
    [
      145,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    24,
    55,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cá chọn gió khởi đầu +35 hoặc -35; bấm thẻ Nhịp chọn 6 hoặc 10. Bấm thuyền bắt đầu x=-80, mỗi nhịp đi 25 cộng Dòng. Khi qua khác phía phao x=0 thì đảo Dòng một lần (đúng x=0 chưa tính). Ngược đếm bước lùi, Dãy ghi x thuyền. Thử đổi gió và số nhịp.",
    "call": "Ghi số lần thuyền bị đẩy ngược",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Gió": 35,
          "Nhịp": 10,
          "Dòng": -35,
          "Đảo": 3,
          "Ngược": 7,
          "x": 30,
          "list": "-20,40,30,20,10,0,-10,50,40,30"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Gió": 35,
          "Nhịp": 6,
          "Dòng": -35,
          "Đảo": 1,
          "Ngược": 4,
          "x": 0,
          "list": "-20,40,30,20,10,0"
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
            "delay": 3
          }
        ],
        "expect": {
          "Gió": -35,
          "Đảo": 0,
          "Ngược": 10,
          "x": -180,
          "list": "-90,-100,-110,-120,-130,-140,-150,-160,-170,-180"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.2
          },
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Đảo": 3,
          "Ngược": 7,
          "x": 30,
          "Bận": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      335,
      7,
      135,
      150
    ]
  },
  "varPositions": {
    "Gió": [
      6,
      6
    ],
    "Dòng": [
      6,
      34
    ],
    "Nhịp": [
      145,
      6
    ],
    "Đảo": [
      145,
      34
    ],
    "Ngược": [
      6,
      62
    ]
  },
  "printCompact": true
});
