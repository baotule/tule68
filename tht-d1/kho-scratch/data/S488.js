makeLesson("S488", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Còn",
        6
      ],
      [
        "wear",
        "Một"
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
            0,
            "Dãy"
          ]
        ]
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
          ">",
          [
            "var",
            "Còn"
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
          ],
          [
            "if",
            [
              "và",
              [
                "<",
                [
                  "my"
                ],
                0
              ],
              [
                "<",
                [
                  "math",
                  "abs",
                  [
                    "mx"
                  ]
                ],
                180
              ]
            ],
            [
              [
                "set",
                "Giỏ",
                [
                  "+",
                  2,
                  [
                    "round",
                    [
                      "/",
                      [
                        "mx"
                      ],
                      125
                    ]
                  ]
                ]
              ],
              [
                "replace",
                [
                  "var",
                  "Giỏ"
                ],
                [
                  "+",
                  [
                    "item",
                    [
                      "var",
                      "Giỏ"
                    ],
                    "Dãy"
                  ],
                  [
                    "costume",
                    "number"
                  ]
                ],
                "Dãy"
              ],
              [
                "add",
                "Còn",
                -1
              ],
              [
                "nextCostume"
              ]
            ]
          ],
          [
            "go",
            0,
            75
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
          "và",
          [
            "=",
            [
              "var",
              "Còn"
            ],
            0
          ],
          [
            "và",
            [
              "=",
              [
                "item",
                1,
                "Dãy"
              ],
              [
                "item",
                2,
                "Dãy"
              ]
            ],
            [
              "=",
              [
                "item",
                2,
                "Dãy"
              ],
              [
                "item",
                3,
                "Dãy"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Ba giỏ đều"
          ]
        ],
        [
          [
            "say",
            "Chưa đều"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Còn",
    "Giỏ"
  ],
  "lists": {
    "Dãy": [
      0,
      0,
      0
    ]
  },
  "hiddenVars": [
    "Giỏ"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "replace",
        [
          "var",
          "Giỏ"
        ],
        [
          "+",
          [
            "item",
            [
              "var",
              "Giỏ"
            ],
            "Dãy"
          ],
          1
        ],
        "Dãy"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Còn": 0,
    "list": "3,3,3",
    "say": "Ba giỏ đều"
  },
  "hint": "Chia 12:Thử thêm hai quả và tìm tổng mỗi giỏ.",
  "positions": [
    [
      -125,
      -50
    ],
    [
      185,
      -125
    ],
    [
      0,
      -50
    ],
    [
      125,
      -50
    ],
    [
      0,
      75
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    2,
    2,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có 6 quả lần lượt nặng 1,2,1,2,1,2. Giữ kéo từng quả từ phía trên vào một trong ba giỏ A/B/C dưới y=0; thả ngoài giỏ không tính. Giỏ ghi tổng cân theo thứ tự A,B,C. Bấm Bạn kiểm khi đủ 6 quả: ba tổng phải bằng nhau.",
    "call": "Báo cách chia hoặc phần cản trở",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                75
              ],
              [
                -62.5,
                12.5
              ],
              [
                -125,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "drag": [
              [
                0,
                75
              ],
              [
                -62.5,
                12.5
              ],
              [
                -125,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "drag": [
              [
                0,
                75
              ],
              [
                0,
                12.5
              ],
              [
                0,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "drag": [
              [
                0,
                75
              ],
              [
                0,
                12.5
              ],
              [
                0,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "drag": [
              [
                0,
                75
              ],
              [
                62.5,
                12.5
              ],
              [
                125,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "drag": [
              [
                0,
                75
              ],
              [
                62.5,
                12.5
              ],
              [
                125,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Còn": 0,
          "list": "3,3,3",
          "say": "Ba giỏ đều"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                75
              ],
              [
                -62.5,
                12.5
              ],
              [
                -125,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Còn": 5,
          "list": "1,0,0",
          "fifthWear": 2,
          "say": "Chưa đều"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                75
              ],
              [
                75,
                70
              ],
              [
                150,
                65
              ]
            ],
            "startActor": 4
          },
          {
            "drag": [
              [
                0,
                75
              ],
              [
                62.5,
                12.5
              ],
              [
                125,
                -50
              ]
            ],
            "startActor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Còn": 5,
          "list": "0,0,1",
          "say": "Chưa đều"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      104,
      110
    ]
  },
  "varPositions": {
    "Còn": [
      140,
      6
    ]
  },
  "printCompact": true
});
