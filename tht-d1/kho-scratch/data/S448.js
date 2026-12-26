makeLesson("S448", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Mùa",
        1
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Thức ăn",
        3
      ],
      [
        "set",
        "Cá",
        5
      ],
      [
        "set",
        "Báo",
        "Mùa 1"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "clear"
      ],
      [
        "push",
        "1: 3/5",
        "Dãy"
      ],
      [
        "send",
        "Đầu"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đầu"
      ],
      [
        "up"
      ],
      [
        "go",
        -136,
        -45
      ],
      [
        "penColor",
        "#126e99"
      ],
      [
        "width",
        4
      ]
    ],
    [
      1,
      [
        "receive",
        "Đầu"
      ],
      [
        "up"
      ],
      [
        "go",
        -136,
        -75
      ],
      [
        "penColor",
        "#e9a22e"
      ],
      [
        "width",
        3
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
          "<",
          [
            "var",
            "Bước"
          ],
          4
        ],
        [
          [
            "set",
            "Trước",
            [
              "var",
              "Thức ăn"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Trước"
              ],
              6
            ],
            [
              [
                "add",
                "Cá",
                2
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Trước"
              ],
              4
            ],
            [
              [
                "add",
                "Cá",
                -1
              ]
            ]
          ],
          [
            "add",
            "Bước",
            1
          ],
          [
            "set",
            "Mùa",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Mùa"
                ],
                4
              ]
            ]
          ],
          [
            "set",
            "Thức ăn",
            [
              "item",
              [
                "var",
                "Mùa"
              ],
              "Thức"
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Mùa"
                ],
                ": "
              ],
              [
                "join",
                [
                  "var",
                  "Thức ăn"
                ],
                [
                  "join",
                  "/",
                  [
                    "var",
                    "Cá"
                  ]
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "set",
            "Báo",
            [
              "join",
              "Mùa ",
              [
                "var",
                "Mùa"
              ]
            ]
          ],
          [
            "send",
            "Vẽ"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "+",
          -136,
          [
            "×",
            60,
            [
              "var",
              "Bước"
            ]
          ]
        ],
        [
          "+",
          -120,
          [
            "×",
            15,
            [
              "var",
              "Cá"
            ]
          ]
        ]
      ],
      [
        "up"
      ]
    ],
    [
      1,
      [
        "receive",
        "Vẽ"
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "+",
          -136,
          [
            "×",
            60,
            [
              "var",
              "Bước"
            ]
          ]
        ],
        [
          "+",
          -120,
          [
            "×",
            15,
            [
              "var",
              "Thức ăn"
            ]
          ]
        ]
      ],
      [
        "up"
      ]
    ],
    [
      3,
      [
        "receive",
        "Đầu"
      ],
      [
        "up"
      ],
      [
        "go",
        110,
        -120
      ],
      [
        "penColor",
        "#40505d"
      ],
      [
        "width",
        1
      ],
      [
        "down"
      ],
      [
        "go",
        -136,
        -120
      ],
      [
        "go",
        -136,
        40
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        110
      ]
    ],
    [
      3,
      [
        "receive",
        "Vẽ"
      ],
      [
        "say",
        [
          "join",
          "Thức ăn ",
          [
            "var",
            "Thức ăn"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            "Mùa ",
            [
              "var",
              "Mùa"
            ]
          ],
          [
            "join",
            " · cá ",
            [
              "var",
              "Cá"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mùa",
    "Bước",
    "Thức ăn",
    "Cá",
    "Trước",
    "Báo"
  ],
  "lists": {
    "Thức": [
      3,
      7,
      9,
      2
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Trước"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Trước",
        [
          "item",
          [
            "+",
            1,
            [
              "mod",
              [
                "var",
                "Mùa"
              ],
              4
            ]
          ],
          "Thức"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mùa": 2,
    "Bước": 1,
    "Thức ăn": 7,
    "Cá": 4,
    "x": -76,
    "y": -60,
    "other": -76,
    "otherY": -15,
    "lines": 4,
    "list": "1: 3/5,2: 7/4"
  },
  "hint": "Điều kiện khác:Đổi một mùa có thức ăn 5 để xem cá giữ nguyên.",
  "positions": [
    [
      -136,
      -45
    ],
    [
      -136,
      -75
    ],
    [
      -175,
      -130
    ],
    [
      0,
      110
    ],
    [
      160,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    12,
    25,
    55,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cờ xanh: mùa 1, thức ăn 3, cá 5. Bấm Lá sen sang mùa mới (4 lần, về mùa 1). Trước khi đổi thức ăn, cá tăng 2 nếu thức ăn mùa trước >6, giảm 1 nếu <4, còn lại giữ. Giọt báo thức ăn mới. Cá và Ếch vẽ hai đường trên cùng trục thời gian: cá xanh đậm, thức ăn vàng; mỗi bước ngang 60, mỗi đơn vị dọc 15; đường trục sẫm ở y=-120. Thẻ số báo lịch. Không đổi lại quá 4 bước; cờ xanh làm mới.",
    "call": "So hai đường thay đổi trên cùng lịch",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          }
        ],
        "expect": {
          "Mùa": 2,
          "Bước": 1,
          "Thức ăn": 7,
          "Cá": 4,
          "x": -76,
          "y": -60,
          "other": -76,
          "otherY": -15,
          "lines": 4,
          "list": "1: 3/5,2: 7/4"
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
          }
        ],
        "expect": {
          "Mùa": 3,
          "Bước": 2,
          "Thức ăn": 9,
          "Cá": 6,
          "x": -16,
          "y": -30,
          "other": -16,
          "otherY": 15,
          "lines": 6,
          "list": "1: 3/5,2: 7/4,3: 9/6"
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
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Mùa": 1,
          "Bước": 4,
          "Cá": 7,
          "Thức ăn": 3,
          "lines": 10,
          "x": 104,
          "y": -15,
          "other": 104,
          "otherY": -75,
          "list": "1: 3/5,2: 7/4,3: 9/6,4: 2/8,1: 3/7"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      322,
      5,
      145,
      166
    ]
  },
  "printCompact": true,
  "pen": true
});
