makeLesson("S281", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Lệch",
        150
      ],
      [
        "set",
        "Ổn",
        0
      ],
      [
        "go",
        -150,
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "set",
            "Ổn",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "x",
                [
                  "mx"
                ]
              ]
            ]
          ],
          [
            "until",
            [
              "<",
              [
                "math",
                "abs",
                [
                  "pos"
                ]
              ],
              6
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "math",
                    "abs",
                    [
                      "pos"
                    ]
                  ],
                  30
                ],
                [
                  [
                    "set",
                    "Bước",
                    20
                  ]
                ],
                [
                  [
                    "set",
                    "Bước",
                    5
                  ]
                ]
              ],
              [
                "push",
                [
                  "var",
                  "Bước"
                ],
                "Dãy"
              ],
              [
                "either",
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
                    [
                      "var",
                      "Bước"
                    ]
                  ]
                ],
                [
                  [
                    "dx",
                    [
                      "×",
                      -1,
                      [
                        "var",
                        "Bước"
                      ]
                    ]
                  ]
                ]
              ],
              [
                "wait",
                0.08
              ]
            ]
          ],
          [
            "repeat",
            3,
            [
              [
                "wait",
                0.12
              ],
              [
                "add",
                "Ổn",
                1
              ]
            ]
          ],
          [
            "set",
            "Lệch",
            [
              "math",
              "abs",
              [
                "pos"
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
    ]
  ],
  "vars": [
    "Lệch",
    "Ổn",
    "Bước",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận",
    "Bước"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        4,
        2,
        0,
        3,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lệch": 3,
    "Ổn": 3,
    "Bận": 0,
    "x": -3,
    "list": "20,20,20,5,5,5,5"
  },
  "hint": "Chính xác hơn:Thử bước gần 2 và chốt lệch 2.",
  "positions": [
    [
      -150,
      0
    ],
    [
      175,
      -120
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    24,
    100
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
    "guide": "Giữ và kéo Rô-bốt theo chiều ngang, thả ở vị trí bất kỳ. Xa tâm hơn 30 bước, xe đi 20 bước/lượt; từ 30 đến 6 bước, đi 5 bước/lượt. Khi lệch không quá 5, xe dừng, chờ đứng yên đủ 3 nhịp rồi chốt độ lệch. Nhật ký Dãy ghi cỡ bước.",
    "call": "Hiện độ lệch cuối cùng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -150,
                0
              ],
              [
                -116.5,
                0
              ],
              [
                -83,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Lệch": 3,
          "Ổn": 3,
          "Bận": 0,
          "x": -3,
          "list": "20,20,20,5,5,5,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -150,
                0
              ],
              [
                -61,
                0
              ],
              [
                28,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lệch": 3,
          "Ổn": 3,
          "Bận": 0,
          "x": 3,
          "list": "5,5,5,5,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -150,
                0
              ],
              [
                -74,
                0
              ],
              [
                2,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Lệch": 2,
          "Ổn": 3,
          "Bận": 0,
          "x": 2,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      340,
      6,
      130,
      110
    ]
  },
  "varPositions": {
    "Lệch": [
      6,
      6
    ],
    "Ổn": [
      135,
      6
    ]
  },
  "printCompact": true
});
