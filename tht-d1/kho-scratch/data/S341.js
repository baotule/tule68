makeLesson("S341", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        -120,
        -90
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
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "goMouse",
                "_mouse_"
              ]
            ]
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
        "set",
        "Trong",
        0
      ],
      [
        "set",
        "Ngoài",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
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
            "send",
            "Dòng"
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
        "Dòng"
      ],
      [
        "set",
        "Trong",
        0
      ],
      [
        "set",
        "Ngoài",
        0
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "NX",
            [
              "+",
              [
                "ofX",
                "x position",
                "Chốt neo"
              ],
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "DX"
              ]
            ]
          ],
          [
            "set",
            "NY",
            [
              "+",
              [
                "ofY",
                "y position",
                "Chốt neo"
              ],
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "DY"
              ]
            ]
          ],
          [
            "clear"
          ],
          [
            "up"
          ],
          [
            "go",
            [
              "ofX",
              "x position",
              "Chốt neo"
            ],
            [
              "ofY",
              "y position",
              "Chốt neo"
            ]
          ],
          [
            "width",
            3
          ],
          [
            "penColor",
            "#456f9d"
          ],
          [
            "down"
          ],
          [
            "glide",
            0.25,
            [
              "var",
              "NX"
            ],
            [
              "var",
              "NY"
            ]
          ],
          [
            "up"
          ],
          [
            "either",
            [
              "not",
              [
                ">",
                [
                  "+",
                  [
                    "×",
                    [
                      "pos"
                    ],
                    [
                      "pos"
                    ]
                  ],
                  [
                    "×",
                    [
                      "height"
                    ],
                    [
                      "height"
                    ]
                  ]
                ],
                3600
              ]
            ],
            [
              [
                "add",
                "Trong",
                1
              ],
              [
                "push",
                "Trong",
                "Dãy"
              ]
            ],
            [
              [
                "add",
                "Ngoài",
                1
              ],
              [
                "push",
                "Ngoài",
                "Dãy"
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "i",
    "Trong",
    "Ngoài",
    "Bận",
    "NX",
    "NY"
  ],
  "lists": {
    "Dãy": [],
    "DX": [
      25,
      -25,
      0,
      0
    ],
    "DY": [
      0,
      0,
      25,
      -25
    ]
  },
  "hiddenVars": [
    "i",
    "Bận",
    "NX",
    "NY"
  ],
  "bugs": [
    {
      "path": [
        4,
        6,
        2,
        10,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "+",
          [
            "×",
            [
              "pos"
            ],
            [
              "pos"
            ]
          ],
          [
            "×",
            [
              "height"
            ],
            [
              "height"
            ]
          ]
        ],
        400
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trong": 4,
    "Ngoài": 0,
    "list": "Trong,Trong,Trong,Trong",
    "thirdX": 0,
    "thirdY": -25,
    "penLength": 25
  },
  "hint": "Dòng mạnh:Thử độ lệch 35 bước.",
  "positions": [
    [
      -170,
      -125
    ],
    [
      175,
      -125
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
      -120,
      -90
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    25,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    5,
    1,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Vòng an toàn bán kính 60. Kéo chốt dây neo đến vị trí muốn giữ. Bấm Thuyền cho dòng đổi 4 hướng, mỗi nhịp mô phỏng 1 giây (0,25 giây trên sân). Phao dịch 25 bước quanh neo theo hướng dòng, dây nối thật đến chốt. Đếm nhịp trong vòng (kể cả biên) và ngoài, mỗi lần bấm chạy 4 nhịp.",
    "call": "Đo thời gian phao ở trong vùng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -90
              ],
              [
                -60,
                -45
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Trong": 4,
          "Ngoài": 0,
          "list": "Trong,Trong,Trong,Trong",
          "thirdX": 0,
          "thirdY": -25,
          "penLength": 25
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -90
              ],
              [
                -35,
                -45
              ],
              [
                50,
                0
              ]
            ],
            "startActor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Trong": 3,
          "Ngoài": 1,
          "list": "Ngoài,Trong,Trong,Trong",
          "thirdX": 50,
          "thirdY": -25
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -90
              ],
              [
                -15,
                -45
              ],
              [
                90,
                0
              ]
            ],
            "startActor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Trong": 0,
          "Ngoài": 4,
          "list": "Ngoài,Ngoài,Ngoài,Ngoài",
          "thirdX": 90,
          "thirdY": -25
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      355,
      6,
      118,
      95
    ]
  },
  "varPositions": {
    "Trong": [
      6,
      6
    ],
    "Ngoài": [
      135,
      6
    ]
  },
  "printCompact": true,
  "pen": true
});
