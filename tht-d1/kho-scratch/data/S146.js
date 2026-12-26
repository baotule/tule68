makeLesson("S146", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -180,
        -70
      ],
      [
        "say",
        ""
      ]
    ],
    [
      1,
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
        "Tổng",
        0
      ],
      [
        "set",
        "Lá",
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
            "Lá",
            1
          ],
          [
            "send",
            "Ghi"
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
            "Lá",
            2
          ],
          [
            "send",
            "Ghi"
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
            "Lá",
            3
          ],
          [
            "send",
            "Ghi"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Ghi"
      ],
      [
        "if",
        [
          "<",
          [
            "length",
            "Dãy"
          ],
          4
        ],
        [
          [
            "push",
            [
              "var",
              "Lá"
            ],
            "Dãy"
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
            "wipe",
            "Dãy"
          ],
          [
            "set",
            "Tổng",
            0
          ],
          [
            "go",
            -180,
            -70
          ],
          [
            "say",
            "Mời chọn"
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
            ">",
            [
              "length",
              "Dãy"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "send",
            "Nhảy"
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
      0,
      [
        "receive",
        "Nhảy"
      ],
      [
        "go",
        -180,
        -70
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "X",
            [
              "item",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ],
              "XL"
            ]
          ],
          [
            "set",
            "Y",
            [
              "item",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ],
              "YL"
            ]
          ],
          [
            "set",
            "Y",
            [
              "+",
              [
                "var",
                "Y"
              ],
              15
            ]
          ],
          [
            "set",
            "Xa",
            [
              "math",
              "sqrt",
              [
                "+",
                [
                  "×",
                  [
                    "-",
                    [
                      "var",
                      "X"
                    ],
                    [
                      "pos"
                    ]
                  ],
                  [
                    "-",
                    [
                      "var",
                      "X"
                    ],
                    [
                      "pos"
                    ]
                  ]
                ],
                [
                  "×",
                  [
                    "-",
                    [
                      "var",
                      "Y"
                    ],
                    [
                      "height"
                    ]
                  ],
                  [
                    "-",
                    [
                      "var",
                      "Y"
                    ],
                    [
                      "height"
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "Tổng",
            [
              "round",
              [
                "var",
                "Xa"
              ]
            ]
          ],
          [
            "glide",
            [
              "/",
              [
                "var",
                "Xa"
              ],
              120
            ],
            [
              "var",
              "X"
            ],
            [
              "var",
              "Y"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lá",
    "i",
    "Bận",
    "X",
    "Y",
    "Xa",
    "Tổng"
  ],
  "lists": {
    "Dãy": [],
    "XL": [
      -95,
      10,
      115
    ],
    "YL": [
      20,
      -45,
      -35
    ]
  },
  "hiddenVars": [
    "i",
    "Bận",
    "X",
    "Y",
    "Xa"
  ],
  "bugs": [
    {
      "path": [
        8,
        5,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "X",
        [
          "item",
          [
            "var",
            "i"
          ],
          "XL"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "list": "3",
    "x": 115,
    "y": -20,
    "Tổng": 299,
    "Bận": 0
  },
  "hint": "Thêm tuyến:Thêm lá thứ tư và cặp tọa độ.",
  "positions": [
    [
      -180,
      -70
    ],
    [
      170,
      -115
    ],
    [
      -95,
      20
    ],
    [
      10,
      -45
    ],
    [
      115,
      -35
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    75,
    75,
    75
  ],
  "layers": [
    5,
    4,
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn tối đa 4 lá theo thứ tự bằng cách bấm từng lá. Rô-bốt chạy: Ếch quay về bờ, lần lượt nhảy lên các lá đã chọn; mỗi chặng tính khoảng cách thật, thời lượng bằng khoảng cách/120 giây. Bấm Ếch để xóa tuyến; đang chạy không sửa tuyến. Không cần loa.",
    "call": "Ếch đi đúng tuyến đã ghi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 3.7
          }
        ],
        "expect": {
          "list": "3",
          "x": 115,
          "y": -20,
          "Tổng": 299,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 3.4
          }
        ],
        "expect": {
          "list": "1,2",
          "x": 10,
          "y": -30,
          "Tổng": 258,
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
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "list": "2,1,2,3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "list": "",
          "x": -180,
          "y": -70,
          "Tổng": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      6,
      145,
      150
    ]
  },
  "printCompact": true
});
