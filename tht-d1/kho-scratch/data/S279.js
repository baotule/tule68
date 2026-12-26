makeLesson("S279", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -145,
        -50
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Trong",
        0
      ],
      [
        "set",
        "Kéo",
        0
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "distance",
                    "_mouse_"
                  ],
                  35
                ],
                [
                  [
                    "set",
                    "Kéo",
                    1
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Kéo"
                  ],
                  1
                ],
                [
                  [
                    "goMouse",
                    "_mouse_"
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "set",
                "Kéo",
                0
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "distance",
                "Lá sen"
              ],
              35
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Trong"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Lượt",
                    1
                  ],
                  [
                    "set",
                    "Trong",
                    1
                  ],
                  [
                    "send",
                    "Báo"
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "distance",
                "Lá sen"
              ],
              55
            ],
            [
              [
                "set",
                "Trong",
                0
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Lượt: ",
          [
            "var",
            "Lượt"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lượt",
    "Trong",
    "Kéo"
  ],
  "lists": {},
  "hiddenVars": [
    "Kéo"
  ],
  "bugs": [
    {
      "path": [
        0,
        6,
        1,
        2,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Trong"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 1,
    "Trong": 1,
    "x": 0,
    "y": 0,
    "say": "Lượt: 1"
  },
  "hint": "Đổi vùng:Thử ngưỡng vào 30 và rời 60.",
  "positions": [
    [
      -145,
      -50
    ],
    [
      150,
      -100
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    29,
    110
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ kéo Ếch đến lá sen. Chỉ tính khi đi vào vùng tâm lá cách dưới 35 bước và chưa ở trong lá. Phải rời xa hẳn (cách trên 55 bước) mới tính lượt mới; giữ đứng trên lá không tăng. Cá báo lượt, cờ xanh đưa Ếch về bờ.",
    "call": "Giữ trên lá vẫn chỉ một lượt",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                -50
              ],
              [
                -80,
                -25
              ],
              [
                -20,
                0
              ],
              [
                0,
                0
              ],
              [
                0,
                0
              ],
              [
                0,
                0
              ]
            ]
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Lượt": 1,
          "Trong": 1,
          "x": 0,
          "y": 0,
          "say": "Lượt: 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                -50
              ],
              [
                -20,
                0
              ],
              [
                0,
                0
              ],
              [
                85,
                0
              ],
              [
                20,
                0
              ],
              [
                0,
                0
              ]
            ]
          }
        ],
        "expect": {
          "Lượt": 2,
          "Trong": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                -50
              ],
              [
                -20,
                0
              ],
              [
                0,
                0
              ],
              [
                44,
                0
              ],
              [
                0,
                0
              ]
            ]
          }
        ],
        "expect": {
          "Lượt": 1,
          "Trong": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                -50
              ],
              [
                -80,
                -40
              ],
              [
                -65,
                0
              ]
            ]
          }
        ],
        "expect": {
          "Lượt": 0,
          "Trong": 0
        }
      }
    ]
  },
  "printCompact": true
});
