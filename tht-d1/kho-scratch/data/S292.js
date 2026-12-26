makeLesson("S292", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Xin",
        0
      ],
      [
        "set",
        "Đã qua",
        0
      ],
      [
        "set",
        "Tốc",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Đợi",
        0
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ],
      [
        "go",
        -185,
        -45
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
            "=",
            [
              "var",
              "A"
            ],
            0
          ]
        ],
        [
          [
            "add",
            "Xin",
            1
          ],
          [
            "set",
            "A",
            1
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
              "Bận"
            ],
            0
          ],
          [
            "=",
            [
              "var",
              "B"
            ],
            0
          ]
        ],
        [
          [
            "add",
            "Xin",
            1
          ],
          [
            "set",
            "B",
            1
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
            "set",
            "Đã qua",
            0
          ],
          [
            "set",
            "Đợi",
            0
          ],
          [
            "go",
            -185,
            -45
          ],
          [
            "send",
            "Về"
          ],
          [
            "set",
            "Tốc",
            5
          ],
          [
            "glide",
            0.7,
            -70,
            -45
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Xin"
              ],
              0
            ],
            [
              [
                "set",
                "Tốc",
                0
              ],
              [
                "set",
                "Đợi",
                1
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "A"
                  ],
                  1
                ],
                [
                  [
                    "send",
                    "Qua"
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "B"
                  ],
                  1
                ],
                [
                  [
                    "send",
                    "Qua nữa"
                  ]
                ]
              ],
              [
                "set",
                "Đợi",
                0
              ]
            ]
          ],
          [
            "set",
            "Tốc",
            10
          ],
          [
            "glide",
            0.7,
            175,
            -45
          ],
          [
            "set",
            "Tốc",
            0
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
      1,
      [
        "receive",
        "Về"
      ],
      [
        "go",
        -10,
        -125
      ]
    ],
    [
      3,
      [
        "receive",
        "Về"
      ],
      [
        "go",
        75,
        -125
      ]
    ],
    [
      1,
      [
        "receive",
        "Qua"
      ],
      [
        "glide",
        1,
        -10,
        70
      ],
      [
        "add",
        "Xin",
        -1
      ],
      [
        "add",
        "Đã qua",
        1
      ],
      [
        "set",
        "A",
        0
      ]
    ],
    [
      3,
      [
        "receive",
        "Qua nữa"
      ],
      [
        "glide",
        1,
        75,
        70
      ],
      [
        "add",
        "Xin",
        -1
      ],
      [
        "add",
        "Đã qua",
        1
      ],
      [
        "set",
        "B",
        0
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -10,
        -125
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        75,
        -125
      ]
    ]
  ],
  "vars": [
    "Xin",
    "Đã qua",
    "Tốc",
    "Bận",
    "Đợi",
    "A",
    "B"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận",
    "A",
    "B"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        7,
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "together",
        "Qua"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Xin": 2,
    "Đã qua": 0,
    "Tốc": 0,
    "x": -70,
    "Bận": 1,
    "fourthY": -125
  },
  "hint": "Ba người:Thêm người thứ ba và đếm trước khi cho xe đi.",
  "positions": [
    [
      -185,
      -45
    ],
    [
      -10,
      -125
    ],
    [
      32,
      -25
    ],
    [
      75,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    26,
    100,
    100
  ],
  "layers": [
    3,
    4,
    1,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ và thẻ “Bạn 2” để xin qua (tối đa hai người). Bấm Xe: đến điểm −70 thì dừng nếu có người đang chờ; từng bạn qua từ dưới lên trên, xe chỉ tăng tốc khi cả hai qua hết. Bấm Xe lần nữa mở lượt mới.",
    "call": "Bạn cuối qua rồi xe mới tăng tốc",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Đợi": 1
            }
          },
          {
            "delay": 0.65
          }
        ],
        "expect": {
          "Xin": 2,
          "Đã qua": 0,
          "Tốc": 0,
          "x": -70,
          "Bận": 1,
          "fourthY": -125
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Xin": 0,
          "Đã qua": 2,
          "Tốc": 0,
          "x": 175,
          "otherY": 70,
          "fourthY": 70,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 3.2
          }
        ],
        "expect": {
          "Xin": 0,
          "Đã qua": 1,
          "x": 175,
          "otherY": -125,
          "fourthY": 70
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Xin": 0,
          "Đã qua": 0,
          "x": 175,
          "otherY": -125
        }
      }
    ]
  },
  "printCompact": true
});
